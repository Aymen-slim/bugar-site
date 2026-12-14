param(
  [Parameter(Mandatory = $true)]
  [ValidateSet("LastFrame", "ConcatAndExtract", "ConvertMenuImage", "SampleBgColor")]
  [string]$Mode,

  [string]$InputPath,
  [string]$OutputPath,
  [string[]]$InputVideos,
  [int]$TargetFrames = 144,
  [int]$Width = 1600,
  [int]$Height = 900
)

$ErrorActionPreference = "Stop"

function Get-VideoInfo($path) {
  $json = & ffprobe -v quiet -print_format json -show_format -show_streams -count_frames $path | ConvertFrom-Json
  $v = $json.streams | Where-Object { $_.codec_type -eq "video" } | Select-Object -First 1
  return @{
    Width = [int]$v.width
    Height = [int]$v.height
    Duration = [double]$json.format.duration
    Frames = [int]$v.nb_read_frames
  }
}

if ($Mode -eq "LastFrame") {
  $tmpDir = Join-Path ([System.IO.Path]::GetTempPath()) ("hf_lastframe_" + [guid]::NewGuid().ToString("N"))
  New-Item -ItemType Directory -Force -Path $tmpDir | Out-Null
  try {
    & ffmpeg -y -v error -sseof -0.25 -i $InputPath -vsync 0 (Join-Path $tmpDir "tail_%04d.png")
    $lastPng = Get-ChildItem $tmpDir -Filter "tail_*.png" | Sort-Object Name | Select-Object -Last 1
    if (-not $lastPng) {
      throw "Failed to extract tail frame from $InputPath"
    }
    $outDir = Split-Path -Parent $OutputPath
    if ($outDir) { New-Item -ItemType Directory -Force -Path $outDir | Out-Null }
    Copy-Item -Force $lastPng.FullName $OutputPath
    Write-Output "LAST_FRAME_OK:$OutputPath"
  } finally {
    Remove-Item -Recurse -Force $tmpDir -ErrorAction SilentlyContinue
  }
}
elseif ($Mode -eq "ConvertMenuImage") {
  $outDir = Split-Path -Parent $OutputPath
  if ($outDir) { New-Item -ItemType Directory -Force -Path $outDir | Out-Null }
  & ffmpeg -y -v error -i $InputPath -vf "scale=1200:900:force_original_aspect_ratio=increase,crop=1200:900" -c:v libwebp -quality 86 -compression_level 5 $OutputPath
  Write-Output "MENU_WEBP_OK:$OutputPath"
}
elseif ($Mode -eq "SampleBgColor") {
  $pyCode = @"
import subprocess, sys
cmd = ['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-vf', 'crop=20:20:8:8', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']
data = subprocess.check_output(cmd)
n = len(data) // 3
r = sum(data[0::3]) // n
g = sum(data[1::3]) // n
b = sum(data[2::3]) // n
print(f'#{r:02X}{g:02X}{b:02X}')
"@
  $hex = & python -c $pyCode $InputPath
  Write-Output $hex
}
elseif ($Mode -eq "ConcatAndExtract") {
  if (-not $InputVideos -or $InputVideos.Count -eq 0) {
    throw "InputVideos required for ConcatAndExtract"
  }

  $masterPath = "assets-raw/master-sequence.mp4"
  $framesDir = "public/frames"
  New-Item -ItemType Directory -Force -Path $framesDir | Out-Null
  Get-ChildItem $framesDir -Filter "frame_*.webp" -ErrorAction SilentlyContinue | Remove-Item -Force

  $inputs = @()
  $filterParts = @()
  $concatInputs = ""
  $durations = @()
  $totalDuration = 0.0

  for ($i = 0; $i -lt $InputVideos.Count; $i++) {
    $vid = $InputVideos[$i]
    $info = Get-VideoInfo $vid
    $durations += [math]::Round($info.Duration, 3)
    $totalDuration += $info.Duration
    $inputs += @("-i", $vid)
    if ($i -eq 0) {
      $filterParts += "[${i}:v]fps=24,scale=${Width}:${Height}:force_original_aspect_ratio=increase,crop=${Width}:${Height},setsar=1,setpts=PTS-STARTPTS[v${i}]"
    } else {
      $filterParts += "[${i}:v]fps=24,scale=${Width}:${Height}:force_original_aspect_ratio=increase,crop=${Width}:${Height},setsar=1,select='gte(n,1)',setpts=PTS-STARTPTS[v${i}]"
    }
    $concatInputs += "[v${i}]"
  }

  $n = $InputVideos.Count
  $filterComplex = ($filterParts -join ";") + ";${concatInputs}concat=n=${n}:v=1:a=0[vout]"

  $ffmpegArgs = @("-y", "-v", "error") + $inputs + @(
    "-filter_complex", $filterComplex,
    "-map", "[vout]",
    "-c:v", "libx264",
    "-crf", "16",
    "-pix_fmt", "yuv420p",
    "-an",
    $masterPath
  )
  & ffmpeg @ffmpegArgs

  $masterInfo = Get-VideoInfo $masterPath
  $extractFps = [math]::Round(($TargetFrames / $masterInfo.Duration), 4)

  & ffmpeg -y -v error -i $masterPath `
    -vf "fps=$extractFps" `
    -c:v libwebp -quality 82 -compression_level 5 `
    (Join-Path $framesDir "frame_%04d.webp")

  $extracted = Get-ChildItem $framesDir -Filter "frame_*.webp" | Sort-Object Name
  $totalBytes = ($extracted | Measure-Object -Property Length -Sum).Sum

  $cum = 0.0
  $boundaries = @(0.0)
  foreach ($d in $durations) {
    $cum += $d
    $boundaries += [math]::Round(($cum / $totalDuration), 4)
  }
  $boundaries[$boundaries.Count - 1] = 1.0

  $report = @{
    masterPath = $masterPath
    masterDuration = [math]::Round($masterInfo.Duration, 3)
    masterFrames = $masterInfo.Frames
    extractedCount = $extracted.Count
    width = $Width
    height = $Height
    totalMB = [math]::Round(($totalBytes / 1MB), 2)
    legDurations = $durations
    legBoundaries = $boundaries
  } | ConvertTo-Json -Depth 4

  Write-Output $report
}
