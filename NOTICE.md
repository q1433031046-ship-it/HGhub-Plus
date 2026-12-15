# Attribution and build

Required Notice: Copyright (c) 2026 HGhub contributors (https://github.com/Minireel/HGhub)

Upstream [Minireel/HGhub](https://github.com/Minireel/HGhub) · v0.0.11 · c8e001cc436796f5855e6a9ab43eb3bd6127b418

This unofficial distribution modifies the Windows host, navigation, cover handling, queue, player controls and settings. Upstream and modified software are distributed under the accompanying PolyForm Noncommercial License 1.0.0. This is source-available software with noncommercial conditions. Third-party components retain their respective licenses. No endorsement by upstream is implied.

## Build on Windows

Use PowerShell 7.2+, Git, Node.js 24, pnpm 11, Rust MSVC 1.97, Visual Studio C++ Build Tools, Windows SDK, Microsoft Edge and WebView2. Use a trusted revision and inspect the patch, scripts and dependencies before building. Start in the extracted source distribution. The output directory must be new, preferably an ASCII path outside any Git checkout.

```powershell
./Adapt.ps1 -CheckLatest
./Adapt.ps1 -BuildDir D:/HGhubCandidate
```

The first command reports the latest stable upstream version tag and its commit. The second defaults to the pinned revision above. For a new release, inspect its changes and supply both -Tag and -Commit (40 hex characters). Use -CheckOnly for patch and lightweight tests, or omit it to install locked dependencies, run UI tests, compile and run native tests. An existing trusted Git mirror with the requested tag may be specified via -LocalRepo. Only the version context is adjusted automatically. A failed check stops the pipeline. A successful full run produces verified.json with the executable digest. Validate shared data compatibility separately before switching. A matching product version does not guarantee compatibility.

Use src-tauri/target/release/huangguo-client.exe as HGhub Plus.exe. Preserve LICENSE, NOTICE.md, THIRD-PARTY-NOTICES.txt and DISCLAIMER.md. Recheck dependencies, licenses, private paths and the distribution file list before publishing any new build. Do not redistribute the development checkout, personal profiles or source plugins. No automatic publication or binary signing is included.
