param(
  [Parameter(Mandatory = $true)]
  [string]$Model,
  [Parameter(Mandatory = $true)]
  [string]$Prompt,
  [Parameter(Mandatory = $true)]
  [string]$OutFile,
  [string]$AspectRatio = "16:9",
  [string]$Resolution = "2k",
  [string]$Quality = "high",
  [int]$Duration = 0,
  [string]$StartImage = "",
  [string]$EndImage = "",
  [string[]]$ImageRefs = @()
)

$ErrorActionPreference = "Stop"

$argsList = @("generate", "create", $Model, "--prompt", $Prompt, "--aspect_ratio", $AspectRatio, "--resolution", $Resolution, "--wait", "--json")

if ($Duration -gt 0) {
  $argsList += @("--duration", "$Duration", "--generate_audio", "false")
} else {
  if ($Quality) {
    $argsList += @("--quality", $Quality)
  }
}

if ($StartImage) {
  $argsList += @("--start-image", $StartImage)
}
if ($EndImage) {
  $argsList += @("--end-image", $EndImage)
}
foreach ($ref in $ImageRefs) {
  if ($ref) {
    $argsList += @("--image-references", $ref)
  }
}

$outDir = Split-Path -Parent $OutFile
if ($outDir) { New-Item -ItemType Directory -Force -Path $outDir | Out-Null }

$raw = & higgsfield @argsList
$jobFile = "$OutFile.job.json"
$raw | Set-Content $jobFile

$parsed = $raw | ConvertFrom-Json
$item = if ($parsed -is [System.Array]) { $parsed[0] } else { $parsed }
$url = $item.result_url
if (-not $url) {
  throw "No result_url found in job output: $raw"
}

Invoke-WebRequest -Uri $url -OutFile $OutFile
$size = (Get-Item $OutFile).Length
Write-Output "OK|$OutFile|$size|$url"
