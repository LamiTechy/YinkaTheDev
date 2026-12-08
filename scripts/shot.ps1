param(
  [string]$Url = "http://localhost:3457",
  [string]$Out = "C:\Users\user\AppData\Local\Temp\opencode\shot.png",
  [int]$Width = 1440,
  [int]$Height = 900,
  [int]$Budget = 10000
)

$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$profile = "C:\Users\user\AppData\Local\Temp\opencode\edge-profile"

& $edge --headless=new --disable-gpu --hide-scrollbars --no-first-run `
  --user-data-dir="$profile" `
  --screenshot="$Out" `
  --window-size=$Width,$Height `
  --virtual-time-budget=$Budget `
  --force-device-scale-factor=1 `
  $Url 2>$null | Out-Null

if (Test-Path $Out) {
  Write-Output "OK $((Get-Item $Out).Length) -> $Out"
} else {
  Write-Output "FAILED -> $Out"
}
