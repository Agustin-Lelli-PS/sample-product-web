$ErrorActionPreference = 'Stop'
$productRoot = Split-Path -Parent $PSScriptRoot
$release = Join-Path (Split-Path -Parent $productRoot) 'local-product-host/sample-product/1.0.0'

Push-Location -LiteralPath $productRoot
try {
    npm.cmd exec -- rsbuild build
    if ($LASTEXITCODE -ne 0) { throw 'Remote build failed.' }

    $remote = Join-Path $productRoot 'dist/remote'
    if (!(Test-Path -LiteralPath (Join-Path $remote 'remoteEntry.js') -PathType Leaf)) {
        throw 'The remote build did not produce remoteEntry.js.'
    }

    New-Item -ItemType Directory -Path $release -Force | Out-Null
    Copy-Item -Path "$remote/*" -Destination $release -Recurse -Force
    Write-Output "Published Sample Product 1.0.0 to $release"
} finally {
    Pop-Location
}
