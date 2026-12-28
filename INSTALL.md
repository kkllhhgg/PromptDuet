# Installing PromptDuet with an AI assistant

[English walkthrough](README.md) · [中文安装与体验](README.zh-CN.md) · [Official releases](https://github.com/kkllhhgg/PromptDuet/releases/latest)

## Choose the smallest setup that fits

| Request | Action |
| --- | --- |
| Try it / 先试听 | Open the [web sampler](https://kkllhhgg.github.io/PromptDuet/) with permission. No download needed. |
| Full studio / 完整工作室 | On Windows use `PromptDuet.exe` if allowed. On macOS, Linux or a restricted PC use `PromptDuet.html` in a current desktop browser. |
| Roaming pet / 独立桌宠 | Windows only. Add `NeonFox.pet` alongside the EXE for the sample fox. The studio already includes the wardrobe. |
| Develop / 修改源码 | Follow the [build guide](docs/guide.md#verify-and-contribute). A normal user needs no Git, Node.js, npm, API key or GitHub login. |

**助手须知**　只在用户要求安装时下载。默认用当前用户可写的新目录，保留旧版本、资料库和伙伴存档。核对来源、版本和 SHA-256 后再按授权打开。先用内置示例验收，不搜索、读取或上传私人记录，不代替用户点 Star。请用用户的语言报告版本、完整路径、校验结果、是否实际启动以及如何重开。

## Download and verify

Work within the user's request. If they only want instructions, show the steps. If updating, remind them to export their library and buddy save from the old studio first. Never overwrite files or change browser permissions, system security settings, file associations or startup items.

Resolve the [latest stable release](https://api.github.com/repos/kkllhhgg/PromptDuet/releases/latest) once. Keep its tag fixed for the entire install. If the API is unavailable, use the official Releases page, select one version and download the named asset and `SHA256SUMS.txt` from that version. Compare the **entire** SHA-256 value for that filename. A mismatch or missing entry means stop. The manifest checks file integrity and is not a publisher signature.

### Windows PowerShell

Run in a writable parent folder. This downloads and checks files only. For the roaming example set `$names = @('PromptDuet.exe','NeonFox.pet')`. For HTML only use `$names = @('PromptDuet.html')`.

```powershell
$ErrorActionPreference = 'Stop'
$names = @('PromptDuet.exe')
$repo = 'kkllhhgg/PromptDuet'
$r = Invoke-RestMethod "https://api.github.com/repos/$repo/releases/latest"
$tag = $r.tag_name
if ($r.draft -or $r.prerelease -or $tag -notmatch '^v[0-9]+\.[0-9]+\.[0-9]+$') { throw 'Check release' }
$dest = New-Item -ItemType Directory -Path "PromptDuet-$tag"
$base = "https://github.com/$repo/releases/download/$tag"
foreach ($name in @('SHA256SUMS.txt') + $names) {
    $file = Join-Path $dest.FullName $name
    Invoke-WebRequest -UseBasicParsing -Uri "$base/$name" -OutFile $file
    if ($name -eq 'SHA256SUMS.txt') {
        $lines = Get-Content -LiteralPath $file
        continue
    }
    $hash = (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash
    if ($lines -notcontains "$hash  $name") { throw "Checksum mismatch for $name" }
    Write-Output "$tag verified $hash $file"
}
```

### macOS and Linux

Download `PromptDuet.html` and `SHA256SUMS.txt` from the same release to a new folder. In that folder run the command for the installed utility and compare both printed hashes. Keep the exact filenames.

```sh
grep '  PromptDuet\.html$' SHA256SUMS.txt
# macOS
shasum -a 256 PromptDuet.html
# Linux
sha256sum PromptDuet.html
```

## Verify the experience

1. Only launch software when authorized. On Windows the launcher is **unsigned**. If blocked, use verified HTML. Never bypass the warning. For optional noninteractive checks run `.\PromptDuet.exe --verify` and, with the sample, `.\PromptDuet.exe --verify-pet .\NeonFox.pet` from the verified folder. Check for exit code 0.
2. Open the app or HTML. Click the demo record and check playback advances. Confirm **Explore → Desk buddy** is available. Do not scan folders, read chat logs, upload data or star the repository as part of installation.
3. For the Windows pet, drag the sample onto the EXE in Explorer. Right-click the fox to exit. See [Windows behavior and storage](docs/desktop.md).
4. Report the tag, absolute paths, checksum results, what actually ran and how to reopen it, in the user's language. Distinguish a verified download from a successful launch. If an action failed, give the exact failed step and a safe fallback.
