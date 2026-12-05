$ErrorActionPreference = "Stop"

$Repo = if ($env:AGY_PACK_REPO) { $env:AGY_PACK_REPO } else { "1pzd/agy-plugins-pack" }
$Ref = if ($env:AGY_PACK_REF) { $env:AGY_PACK_REF } else { "main" }
$Preset = if ($env:AGY_PRESET) { $env:AGY_PRESET } else { "all" }
$Only = $env:AGY_ONLY
$TargetDir = if ($env:AGY_TARGET) { $env:AGY_TARGET } else { Join-Path $env:USERPROFILE ".gemini\config\plugins" }

Write-Host "[agy-plugins-pack] Downloading bundle from https://github.com/$Repo ($Ref)..." -ForegroundColor Cyan

$tmpDir = Join-Path $env:TEMP ("agy-plugins-pack-" + [Guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $tmpDir -Force | Out-Null

try {
  $zipPath = Join-Path $tmpDir "pack.zip"
  $url = "https://github.com/$Repo/archive/refs/heads/$Ref.zip"
  Invoke-WebRequest -Uri $url -OutFile $zipPath -UseBasicParsing
  Expand-Archive -Path $zipPath -DestinationPath $tmpDir -Force

  $extractedRoot = Get-ChildItem -Path $tmpDir -Directory | Select-Object -First 1
  if (-not $extractedRoot) {
    throw "Failed to extract archive from $url"
  }

  $nodeCmd = Get-Command node -ErrorAction SilentlyContinue
  if ($nodeCmd) {
    $argsList = @((Join-Path $extractedRoot.FullName "scripts\install.mjs"), "--preset", $Preset, "--target", $TargetDir)
    if ($Only) {
      $argsList += @("--only", $Only)
    }
    & node @argsList
    if ($LASTEXITCODE -ne 0) {
      throw "install.mjs exited with code $LASTEXITCODE"
    }
  } else {
    New-Item -ItemType Directory -Path $TargetDir -Force | Out-Null
    $manifest = Get-Content (Join-Path $extractedRoot.FullName "manifest.json") -Raw -Encoding UTF8 | ConvertFrom-Json
    $selected = $manifest.plugins
    if ($Only) {
      $onlySet = $Only.Split(",") | ForEach-Object { $_.Trim() } | Where-Object { $_ }
      $selected = $selected | Where-Object { $onlySet -contains $_.id }
    } elseif ($Preset -ne "all") {
      $selected = $selected | Where-Object { $_.preset -eq $Preset }
    }
    foreach ($p in $selected) {
      $src = Join-Path $extractedRoot.FullName ("plugins\" + $p.id)
      $dst = Join-Path $TargetDir $p.id
      Write-Host "[agy-plugins-pack] Installing $($p.id) ($($p.version))..." -ForegroundColor Green
      New-Item -ItemType Directory -Path $dst -Force | Out-Null
      Get-ChildItem -Path $src -Recurse -File | ForEach-Object {
        $rel = $_.FullName.Substring($src.Length).TrimStart('\', '/')
        $outFile = Join-Path $dst $rel
        $outParent = Split-Path -Parent $outFile
        if (-not (Test-Path $outParent)) {
          New-Item -ItemType Directory -Path $outParent -Force | Out-Null
        }
        Copy-Item -Path $_.FullName -Destination $outFile -Force
      }
    }
    Write-Host "[agy-plugins-pack] Done! Restart Antigravity to load all $($selected.Count) plugins." -ForegroundColor Cyan
  }
} finally {
  Remove-Item -Path $tmpDir -Recurse -Force -ErrorAction SilentlyContinue
}
