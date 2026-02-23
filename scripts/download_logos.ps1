# Downloads common engineering software logos into media/website_images
# Run from project root (PowerShell):
#   .\scripts\download_logos.ps1

$target = "media/website_images"
if (-not (Test-Path $target)) { New-Item -ItemType Directory -Path $target | Out-Null }

$logos = @{
  "solidworks" = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/solidworks.svg";
  "autocad"    = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/autocad.svg";
  "autodesk"   = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/autodesk.svg";
  "tekla"      = "https://upload.wikimedia.org/wikipedia/commons/3/3b/Tekla_logo.svg";
  "creo"       = "https://seeklogo.com/images/P/ptc-creo-logo-3B809D26DD-seeklogo.com.png";
  "staadpro"   = "https://upload.wikimedia.org/wikipedia/commons/2/29/STAAD.Pro_logo.svg";
  "catia"      = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/catia.svg";
  "ametank"    = "https://example.com/ametank-logo.svg"; # replace with real URL if known
  "fe"         = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/ansys.svg";
}

foreach ($name in $logos.Keys) {
  $url = $logos[$name]
  $ext = [System.IO.Path]::GetExtension($url)
  if (-not $ext) { $ext = ".svg" }
  $out = Join-Path $target ($name + $ext)
  Write-Host "Downloading $name from $url -> $out"
  try {
    Invoke-WebRequest -Uri $url -OutFile $out -UseBasicParsing -ErrorAction Stop
    Write-Host "Saved $out"
  } catch {
    Write-Warning "Failed to download $name from $url. You may need to provide a different URL or download manually."
  }
}

Write-Host "Done. Check $target for downloaded logos."
