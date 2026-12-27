#Requires -Version 7.2
param(
 [string]$BuildDir,
 [ValidatePattern('^v\d+\.\d+\.\d+$')][string]$Tag='v0.0.11',
 [ValidatePattern('^[0-9a-f]{40}$')][string]$Commit='c8e001cc436796f5855e6a9ab43eb3bd6127b418',
 [switch]$CheckLatest,
 [switch]$CheckOnly,
 [string]$LocalRepo
)
$ErrorActionPreference='Stop'
$repo='https://github.com/Minireel/HGhub.git'
function RequireSuccess([string]$stage){
 if ($LASTEXITCODE -ne 0) { throw "Stopped at $stage. Keep your installed host." }
}
if($CheckLatest){
 $refs=git ls-remote --sort=-v:refname --tags $repo 'v*'
 RequireSuccess 'upstream check'
 $ref=$refs|Where-Object {$_ -match 'refs/tags/v\d+\.\d+\.\d+$'}|Select-Object -First 1
 if(!$ref){throw 'No stable release tag'}
 $name=($ref -split '/')[-1]
 $peeled=$refs|Where-Object {$_.EndsWith("/$name^{}")}|Select-Object -First 1
 $revision=(($peeled ?? $ref) -split '\s+')[0]
 return [pscustomobject]@{Tag=$name;Commit=$revision;MatchesPin=($name -eq $Tag -and $revision -eq $Commit)}
}
if(!$BuildDir -or (Test-Path -LiteralPath $BuildDir)){throw 'Choose a new build directory'}
$BuildDir=$ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($BuildDir)
if($LocalRepo){
 $actual=git -C $LocalRepo rev-parse --verify "refs/tags/$Tag^{commit}"
 RequireSuccess 'local tag'
 if($actual -ne $Commit){throw 'Unexpected local tag'}
 New-Item -ItemType Directory -Path $BuildDir|Out-Null
 $archive=Join-Path $BuildDir 'base.tar'
 git -C $LocalRepo archive --format=tar --output=$archive $Commit
 RequireSuccess 'archive'
 tar -xf $archive -C $BuildDir
 RequireSuccess 'extract'
 Remove-Item -LiteralPath $archive
}else{
 git clone --depth 1 --branch $Tag $repo $BuildDir
 RequireSuccess 'clone'
 if((git -C $BuildDir rev-parse HEAD) -ne $Commit){throw 'Unexpected revision'}
}
Push-Location -LiteralPath $BuildDir
try{
 $cfg=Get-Content src-tauri/tauri.conf.json -Raw|ConvertFrom-Json
 if($cfg.identifier -cne 'com.hghub.player' -or "v$($cfg.version)" -cne $Tag -or $cfg.productName -cne 'HGhub'){throw 'Unexpected identity or version'}
 if((Get-Content package.json -Raw|ConvertFrom-Json).version -cne $cfg.version){throw 'Upstream version mismatch'}
 $patch=(Get-Content -Raw -LiteralPath "$PSScriptRoot/plus.patch").Replace('-  "version": "0.0.11",','-  "version": "'+$cfg.version+'",')
 $inputPatch=Join-Path $BuildDir 'candidate.patch'
 [IO.File]::WriteAllText($inputPatch,$patch)
 git apply --check --whitespace=error $inputPatch
 RequireSuccess 'compatibility'
 git apply $inputPatch
 RequireSuccess 'apply'
 Remove-Item -LiteralPath $inputPatch
 if((Get-Content src/plus/mods.ts -Raw).Replace("`r`n","`n") -cne (Get-Content "$PSScriptRoot/sdk.ts" -Raw).Replace("`r`n","`n")){throw 'API mismatch'}
 node tests/plus/mods.test.ts
 RequireSuccess 'mod API'
 node tests/plus/plus.test.ts
 RequireSuccess 'host behavior'
 node tests/plus/discovery.test.ts
 RequireSuccess 'discovery'
 node tests/plus/downloads.test.ts
 RequireSuccess 'media validation'
 node tests/plus/buffer.test.ts
 RequireSuccess 'playback buffer targets'
 if($CheckOnly){return "Patch checks passed for $Tag. Build not requested."}
 $priorTarget=$env:CARGO_TARGET_DIR
 try{
  $env:CARGO_TARGET_DIR=Join-Path $BuildDir 'src-tauri/target'
  pnpm install --frozen-lockfile
  RequireSuccess 'install'
  node scripts/test-app-updates.mjs
  RequireSuccess 'release checks'
  node tests/plus/category-tabs.mjs
  RequireSuccess 'category navigation'
  node tests/plus/smoke.mjs
  RequireSuccess 'UI'
  node tests/plus/dock.mjs
  RequireSuccess 'mini player'
  node tests/plus/queue-player.mjs
  RequireSuccess 'queue and player integration'
  node tests/plus/playback.mjs
  RequireSuccess 'playback retry'
  node tests/plus/paging.mjs
  RequireSuccess 'adaptive paging'
  node tests/plus/poster-cache.mjs
  RequireSuccess 'saved posters'
  node tests/plus/history.mjs
  RequireSuccess 'watch history'
  node tests/plus/tabs.mjs
  RequireSuccess 'tab preloading'
  node tests/plus/controls.mjs
  RequireSuccess 'player controls'
  node tests/plus/buffer.mjs
  RequireSuccess 'buffer and transfer display'
  node tests/plus/preview.mjs
  RequireSuccess 'timeline preview'
  node tests/plus/reading.mjs
  RequireSuccess 'reader'
  node tests/plus/download-ui.mjs
  RequireSuccess 'downloads'
  pnpm app:build --no-bundle
  RequireSuccess 'host build'
  cargo test --locked --release --manifest-path src-tauri/Cargo.toml
  RequireSuccess 'native tests'
  $binary=Join-Path $BuildDir 'src-tauri/target/release/huangguo-client.exe'
  $plusVersion=(Get-Content src-tauri/tauri.conf.json -Raw|ConvertFrom-Json).version
  if((Get-Item $binary).VersionInfo.ProductVersion -cne $plusVersion){throw 'Binary version mismatch'}
  $receipt=[ordered]@{version=$plusVersion;tag=$Tag;commit=$Commit;sha256=(Get-FileHash $binary).Hash;verifiedTests=$true}
  $receipt|ConvertTo-Json|Set-Content -LiteralPath "$BuildDir/verified.json"
  $receipt
 }finally{$env:CARGO_TARGET_DIR=$priorTarget}
}finally{Pop-Location}
