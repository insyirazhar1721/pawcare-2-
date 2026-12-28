$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Runtime = Join-Path $Root 'runtime'
$Php = Join-Path $Runtime 'php.exe'
if (Test-Path $Php) { Write-Host 'Portable PHP already installed.'; exit 0 }
New-Item -ItemType Directory -Force -Path $Runtime | Out-Null
$Zip = Join-Path $Runtime 'php-portable.zip'
$Url = 'https://windows.php.net/downloads/releases/php-8.4.24-nts-Win32-vs17-x64.zip'
Write-Host 'Downloading PHP 8.4 portable runtime (one-time setup)...' -ForegroundColor Cyan
Invoke-WebRequest -Uri $Url -OutFile $Zip -UseBasicParsing
Write-Host 'Extracting PHP runtime...'
Expand-Archive -LiteralPath $Zip -DestinationPath $Runtime -Force
Remove-Item $Zip -Force
$IniSource = Join-Path $Runtime 'php.ini-development'
$Ini = Join-Path $Runtime 'php.ini'
Copy-Item $IniSource $Ini -Force
$Text = Get-Content $Ini -Raw
$Text = $Text -replace ';extension_dir = "ext"', 'extension_dir = "ext"'
$Text = $Text -replace ';extension=curl', 'extension=curl'
$Text = $Text -replace ';extension=fileinfo', 'extension=fileinfo'
$Text = $Text -replace ';extension=gd', 'extension=gd'
$Text = $Text -replace ';extension=mbstring', 'extension=mbstring'
$Text = $Text -replace ';extension=openssl', 'extension=openssl'
$Text = $Text -replace ';extension=pdo_sqlite', 'extension=pdo_sqlite'
$Text = $Text -replace ';extension=sqlite3', 'extension=sqlite3'
$Text = $Text -replace ';extension=zip', 'extension=zip'
$Text = $Text -replace ';extension=dom', 'extension=dom'
$Text = $Text -replace ';extension=xml', 'extension=xml'
$Text = $Text -replace ';extension=sodium', 'extension=sodium'
Set-Content -Path $Ini -Value $Text -Encoding ASCII
Write-Host 'Portable PHP installed.' -ForegroundColor Green
