param(
    [Parameter(Mandatory = $true)]
    [string]$PdfPath,
    [string]$OutPath = "",
    [string]$Lang = "en-US"
)

$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Runtime.WindowsRuntime

$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
})[0]
$asTaskAction = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction'
})[0]

function AwaitOp($op, $t) {
    $net = $asTaskGeneric.MakeGenericMethod($t).Invoke($null, @($op))
    $net.Wait() | Out-Null
    return $net.Result
}

function AwaitAct($act) {
    $net = $asTaskAction.Invoke($null, @($act))
    $net.Wait() | Out-Null
}

$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType=WindowsRuntime]
$null = [Windows.Data.Pdf.PdfPageRenderOptions, Windows.Data.Pdf, ContentType=WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType=WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics.Imaging, ContentType=WindowsRuntime]
$null = [Windows.Graphics.Imaging.SoftwareBitmap, Windows.Graphics.Imaging, ContentType=WindowsRuntime]
$null = [Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType=WindowsRuntime]
$null = [Windows.Globalization.Language, Windows.Globalization, ContentType=WindowsRuntime]

$engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage([Windows.Globalization.Language]::new($Lang))
if (-not $engine) {
    $engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage([Windows.Globalization.Language]::new("en-US"))
}
if (-not $engine) {
    $firstLang = [Windows.Media.Ocr.OcrEngine]::AvailableRecognizerLanguages | Select-Object -First 1
    if ($firstLang) {
        $engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage($firstLang)
    }
}
if (-not $engine) {
    throw "No Windows OCR recognizer language is available on this system."
}

$resolvedPdf = (Resolve-Path -LiteralPath $PdfPath).Path
$fs = [System.IO.File]::OpenRead($resolvedPdf)
$sb = New-Object System.Text.StringBuilder

try {
    $ras = [System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream($fs)
    $pdf = AwaitOp ([Windows.Data.Pdf.PdfDocument]::LoadFromStreamAsync($ras)) ([Windows.Data.Pdf.PdfDocument])
    $pageCount = $pdf.PageCount

    for ($i = 0; $i -lt $pageCount; $i++) {
        $page = $pdf.GetPage([uint32]$i)
        $stream = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
        $bmp = $null
        try {
            $opts = New-Object Windows.Data.Pdf.PdfPageRenderOptions
            $targetW = [uint32]([Math]::Min(2200, [Math]::Max(1400, $page.Size.Width * 2)))
            $opts.DestinationWidth = $targetW
            AwaitAct ($page.RenderToStreamAsync($stream, $opts))
            $decoder = AwaitOp ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
            $bmp = AwaitOp ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
            $ocr = AwaitOp ($engine.RecognizeAsync($bmp)) ([Windows.Media.Ocr.OcrResult])
            $lines = $ocr.Lines | ForEach-Object { $_.Text }
            $pageText = ($lines -join "`n").Trim()
            if ($pageText) {
                [void]$sb.Append($pageText)
                [void]$sb.Append("`n`n")
            }
        } finally {
            if ($bmp) { $bmp.Dispose() }
            if ($stream) { $stream.Dispose() }
            if ($page) { $page.Dispose() }
        }
    }

    $finalText = $sb.ToString().Trim()
    if ($OutPath) {
        [System.IO.File]::WriteAllText($OutPath, $finalText, (New-Object System.Text.UTF8Encoding($false)))
        Write-Output "OK PAGES=$pageCount"
    } else {
        Write-Output $finalText
    }
} finally {
    if ($fs) { $fs.Dispose() }
}
