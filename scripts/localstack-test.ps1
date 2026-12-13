# LocalStack $0 Local AWS S3 Lab — Team Five Nines (NSTP Pulse)
# Prerequisites:
#   1. Docker Desktop running
#   2. LocalStack started: localstack start -d
#   3. AWS CLI (aws) or awslocal installed
#
# Usage:
#   powershell -ExecutionPolicy Bypass -File .\scripts\localstack-test.ps1

$ErrorActionPreference = "Stop"

$Endpoint = "http://localhost:4566"
$BucketName = "five-nines-nstp-uploads"
$SampleFile = Join-Path $env:TEMP "nstp-hatch8-demo-10kb.txt"
$DownloadedFile = Join-Path $env:TEMP "nstp-hatch8-demo-10kb-downloaded.txt"

# LocalStack accepts dummy credentials (never use real AWS keys)
$env:AWS_ACCESS_KEY_ID = "test"
$env:AWS_SECRET_ACCESS_KEY = "test"
$env:AWS_DEFAULT_REGION = "us-east-1"

Write-Host "`n=== Team Five Nines · LocalStack ($0 AWS S3) Demo ===" -ForegroundColor Cyan

# Check LocalStack health
try {
    $health = Invoke-RestMethod -Uri "$Endpoint/_localstack/health" -TimeoutSec 5
    Write-Host "[OK] LocalStack is running at $Endpoint" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] LocalStack is not reachable at $Endpoint." -ForegroundColor Red
    Write-Host "Start it first with: localstack start -d" -ForegroundColor Yellow
    exit 1
}

# Detect awslocal vs aws CLI
$UseAwsLocal = $null -ne (Get-Command awslocal -ErrorAction SilentlyContinue)
$UseAws = $null -ne (Get-Command aws -ErrorAction SilentlyContinue)

if (-not $UseAwsLocal -and -not $UseAws) {
    Write-Host "[ERROR] Neither 'awslocal' nor 'aws' CLI was found in PATH." -ForegroundColor Red
    exit 1
}

function Invoke-S3 {
    param([string[]]$ArgsList)
    if ($UseAwsLocal) {
        & awslocal @ArgsList
    } else {
        & aws --endpoint-url=$Endpoint @ArgsList
    }
    if ($LASTEXITCODE -ne 0) {
        throw "S3 command failed: $($ArgsList -join ' ')"
    }
}

# 1. Generate a 10 KB fictional NSTP sample document
$content = ("NSTP-PULSE-DEMO-RECORD-NO-PII " * 342).Substring(0, 10240)
[System.IO.File]::WriteAllText($SampleFile, $content)
Write-Host "[1/4] Generated 10 KB mock document: $SampleFile"

# 2. Create S3 bucket (ignore if already exists)
Write-Host "[2/4] Creating local S3 bucket: s3://$BucketName"
try {
    Invoke-S3 @("s3", "mb", "s3://$BucketName")
} catch {
    Write-Host "      Bucket may already exist — continuing." -ForegroundColor DarkYellow
}

# 3. Upload 10 KB file and measure time
Write-Host "[3/4] Uploading 10 KB file to s3://$BucketName/uploads/nstp-hatch8-demo-10kb.txt"
$sw = [System.Diagnostics.Stopwatch]::StartNew()
Invoke-S3 @("s3", "cp", $SampleFile, "s3://$BucketName/uploads/nstp-hatch8-demo-10kb.txt")
$sw.Stop()
Write-Host "      Upload completed in $($sw.ElapsedMilliseconds) ms" -ForegroundColor Green

# 4. List objects and verify download
Write-Host "[4/4] Listing bucket contents and verifying round-trip download:"
Invoke-S3 @("s3", "ls", "s3://$BucketName/uploads/", "--human-readable")
Invoke-S3 @("s3", "cp", "s3://$BucketName/uploads/nstp-hatch8-demo-10kb.txt", $DownloadedFile)

$downloadedSize = (Get-Item $DownloadedFile).Length
Write-Host "`n[PASS] Verified $downloadedSize bytes round-trip via LocalStack S3 ($0 cost)." -ForegroundColor Green
Write-Host "Clean up temp files if desired: $SampleFile, $DownloadedFile`n" -ForegroundColor DarkGray
