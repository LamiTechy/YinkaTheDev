param(
  [string]$OutRoot = (Join-Path $PSScriptRoot "..\public")
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

function C {
  param([string]$Hex, [int]$A = 255)
  $h = $Hex.TrimStart("#")
  $r = [Convert]::ToByte($h.Substring(0, 2), 16)
  $g = [Convert]::ToByte($h.Substring(2, 2), 16)
  $b = [Convert]::ToByte($h.Substring(4, 2), 16)
  return [System.Drawing.Color]::FromArgb($A, $r, $g, $b)
}

function Save-Jpeg {
  param($Bitmap, [string]$Path, [int]$Quality = 82)
  $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
    Where-Object { $_.MimeType -eq "image/jpeg" }
  $params = [System.Drawing.Imaging.EncoderParameters]::new(1)
  $params.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new(
    [System.Drawing.Imaging.Encoder]::Quality,
    [long]$Quality
  )
  $dir = Split-Path $Path -Parent
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  $Bitmap.Save($Path, $codec, $params)
  $params.Dispose()
  Write-Host "wrote $Path"
}

function New-VerticalGradient {
  param([int]$W, [int]$H, [string]$From, [string]$To, [int]$Angle = 30)
  $rect = [System.Drawing.Rectangle]::new(0, 0, $W, $H)
  return [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    $rect,
    (C $From),
    (C $To),
    [float]$Angle
  )
}

function Draw-Placeholder {
  param([int]$W, [int]$H, [string]$Title, [string]$Subtitle, [string]$Path)

  $bmp = [System.Drawing.Bitmap]::new($W, $H)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = "AntiAlias"
  $g.TextRenderingHint = "ClearTypeGridFit"

  $bg = New-VerticalGradient $W $H "141416" "050505" 30
  $g.FillRectangle($bg, 0, 0, $W, $H)
  $bg.Dispose()

  $accent = [System.Drawing.SolidBrush]::new((C "C6FF00"))
  $ink = [System.Drawing.SolidBrush]::new((C "F2F2F0"))
  $muted = [System.Drawing.SolidBrush]::new((C "8A8A90" 170))
  $panel = [System.Drawing.SolidBrush]::new((C "FFFFFF" 16))
  $line = [System.Drawing.Pen]::new((C "FFFFFF" 30), 1)

  $g.FillRectangle($accent, [int]($W * 0.06), [int]($H * 0.08), [int]($W * 0.18), 6)

  $titleSize = [float][Math]::Max(18, [int]($W * 0.042))
  $subSize = [float][Math]::Max(11, [int]($W * 0.018))
  $tagSize = [float][Math]::Max(10, [int]($W * 0.015))

  $titleFont = [System.Drawing.Font]::new("Segoe UI", $titleSize, [System.Drawing.FontStyle]::Bold)
  $subFont = [System.Drawing.Font]::new("Segoe UI", $subSize, [System.Drawing.FontStyle]::Regular)
  $tagFont = [System.Drawing.Font]::new("Consolas", $tagSize, [System.Drawing.FontStyle]::Regular)

  $titleY = [int]($H * 0.16)
  $g.DrawString($Title, $titleFont, $ink, [float]([int]($W * 0.06)), [float]$titleY)
  $g.DrawString($Subtitle, $subFont, $muted, [float]([int]($W * 0.06)), [float]($titleY + $titleFont.Height + 8))
  $g.DrawString("PLACEHOLDER  -  replace this file in /public", $tagFont, $accent, [float]([int]($W * 0.06)), [float]([int]($H * 0.88)))

  for ($i = 0; $i -lt 5; $i++) {
    $x = [int]($W * 0.06)
    $y = [int]($H * 0.42) + ($i * [int]($H * 0.07))
    $w = [int]($W * (0.5 + ($i % 3) * 0.14))
    $h = [int]($H * 0.038)
    $rect = [System.Drawing.Rectangle]::new($x, $y, $w, $h)
    $g.FillRectangle($panel, $rect)
    $g.DrawRectangle($line, $rect)
  }

  $g.FillEllipse($accent, [int]($W * 0.86), [int]($H * 0.16), [int]($W * 0.07), [int]($W * 0.07))

  Save-Jpeg $bmp $Path
  $bmp.Dispose()
  $titleFont.Dispose()
  $subFont.Dispose()
  $tagFont.Dispose()
  $accent.Dispose()
  $ink.Dispose()
  $muted.Dispose()
  $panel.Dispose()
  $line.Dispose()
}

$work = Join-Path $OutRoot "images\work"
Draw-Placeholder -W 1280 -H 800 -Title "Best Etiquette Driving School" -Subtitle "Client website - Lagos" -Path (Join-Path $work "best-etiquette.jpg")
Draw-Placeholder -W 1280 -H 800 -Title "CampusPlug" -Subtitle "Campus marketplace - web + mobile" -Path (Join-Path $work "campusplug.jpg")
Draw-Placeholder -W 1280 -H 800 -Title "Realms Originals" -Subtitle "Luxury streetwear e-commerce" -Path (Join-Path $work "realms-originals.jpg")
Draw-Placeholder -W 1280 -H 800 -Title "Career Decipher" -Subtitle "Career booking platform" -Path (Join-Path $work "career-decipher.jpg")
Draw-Placeholder -W 1280 -H 800 -Title "Gadget Store" -Subtitle "Devices storefront" -Path (Join-Path $work "gadget-store.jpg")
Draw-Placeholder -W 1280 -H 800 -Title "AI Study Assistant" -Subtitle "Next.js AI study tool" -Path (Join-Path $work "ai-study-assistant.jpg")
Draw-Placeholder -W 1280 -H 800 -Title "Bloom" -Subtitle "AI mood companion - mobile" -Path (Join-Path $work "bloom.jpg")

$portraitPath = Join-Path $OutRoot "images\portrait.jpg"
$W = 640
$H = 800
$bmp = [System.Drawing.Bitmap]::new($W, $H)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = "AntiAlias"
$g.TextRenderingHint = "ClearTypeGridFit"

$bg = New-VerticalGradient $W $H "1A1A1D" "050505" 40
$g.FillRectangle($bg, 0, 0, $W, $H)
$bg.Dispose()

$accent = [System.Drawing.SolidBrush]::new((C "C6FF00"))
$ring = [System.Drawing.Pen]::new((C "C6FF00"), 1.5)
$glow = [System.Drawing.SolidBrush]::new((C "C6FF00" 28))
$white = [System.Drawing.SolidBrush]::new((C "F2F2F0"))

$g.FillEllipse($glow, 190, 170, 260, 260)
$g.DrawEllipse($ring, 170, 150, 300, 300)

$yFont = [System.Drawing.Font]::new("Segoe UI", [float]150, [System.Drawing.FontStyle]::Bold)
$size = $g.MeasureString("Y", $yFont)
$g.DrawString("Y", $yFont, $accent, [float]((640 - $size.Width) / 2), [float](150 + (300 - $size.Height) / 2))

$tagFont = [System.Drawing.Font]::new("Consolas", [float]20, [System.Drawing.FontStyle]::Regular)
$tag = "YOUR PHOTO HERE"
$tagSize = $g.MeasureString($tag, $tagFont)
$g.DrawString($tag, $tagFont, $white, [float]((640 - $tagSize.Width) / 2), [float]530)

$subFont = [System.Drawing.Font]::new("Segoe UI", [float]18, [System.Drawing.FontStyle]::Regular)
$sub = "Soyemi Mujeeb - YinkaTheDev"
$subSize = $g.MeasureString($sub, $subFont)
$g.DrawString($sub, $subFont, $white, [float]((640 - $subSize.Width) / 2), [float]575)

$noteFont = [System.Drawing.Font]::new("Consolas", [float]15, [System.Drawing.FontStyle]::Regular)
$note = "/public/images/portrait.jpg"
$noteSize = $g.MeasureString($note, $noteFont)
$g.DrawString($note, $noteFont, $accent, [float]((640 - $noteSize.Width) / 2), [float]745)

Save-Jpeg $bmp $portraitPath
$bmp.Dispose()
$yFont.Dispose()
$tagFont.Dispose()
$subFont.Dispose()
$noteFont.Dispose()
$accent.Dispose()
$ring.Dispose()
$glow.Dispose()
$white.Dispose()
