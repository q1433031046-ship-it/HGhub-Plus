# HGhub Plus v0.3.7

**[直接下载 Windows 64 位 · v0.3.7（ZIP）](https://github.com/q1433031046-ship-it/HGhub-Plus/releases/download/v0.3.7/HGhub-Plus-0.3.7-Windows-x64.zip)** · [发布说明与校验值](https://github.com/q1433031046-ship-it/HGhub-Plus/releases/tag/v0.3.7) · [更新日志](CHANGELOG.md) · [English](README.en.md)

只需下载 `HGhub-Plus-0.3.7-Windows-x64.zip`。GitHub 自动生成的 **Source code** 两个压缩包供开发者使用。

![HGhub Plus：挑片、排队、调整画面](docs/images/plus/cover.webp)

HGhub Plus 是给 Windows 上的 [HGhub](https://github.com/Minireel/HGhub) 做的非官方增强版。

- **全体测速**：在「分类」或「片源导航」点一次，跨标签、跨分区检测已启用且内容偏好允许的片源。置顶顺序保留，其余按有效列表的返回耗时排序。只测列表，不下载视频，结果不代表带宽或可播放性。
- **边看边找**：普通视频播放时点返回，画面缩到右下角。拖动画面移动，拖左上角调大小，双击画面还原。点 × 结束播放。可在「增强设置」关闭「返回时小窗播放」。回到首页会关闭小窗。
- **进度控制**：点击或拖动进度条，右方向键前进 3 秒，左方向键后退 5 秒。部分直播和受限来源不支持跳转。
- **按 Q 加入待看**：在搜索或分类中，将鼠标停在封面上按 Q，再按一次移出。跨来源排队时，队列会显示每条视频的片源名称。
- **调画面不用翻菜单**：播放时按 R 旋转、Alt＋滚轮缩放、0 复位。
- **在浏览器中打开原片**：来源提供可用的原网页时，核对目标域名，再用默认浏览器打开。原站可能要求登录或限制播放。

## 下载与快速上手

1. 如果已在使用 HGhub 或旧版 Plus，请先退出并备份本机资料。两个版本共用片库，请勿同时运行。
2. 将 ZIP 完整解压到新文件夹，双击 **HGhub Plus.exe**。程序需要 WebView2，未签名，不附带片源、账号或订阅。
3. 打开 **设置 → 关于** 查看版本。**Plus 0.3.7** 是本次增强版，上游 HGhub 0.0.11 表示兼容基线，无需另行下载原版。

## 功能截图

以下画面来自前端演示，使用虚构数据，不是 Windows 实机截图。

![按 Q 前后对照：封面出现勾选，待看数量增加](docs/images/plus/03-quick-queue.webp)
*看到想看的，悬停按 Q 加入；再按一次移出。*

![不同来源的条目排在同一个队列](docs/images/plus/04-cross-source-queue.webp)
*不同来源的条目放在一起，能否播放仍取决于对应来源。*

![播放器显示进度、音量和全屏等操作](docs/images/plus/05-playback.webp)
*进度、音量和全屏等操作集中在播放器里。*

![用 R 旋转画面后的效果](docs/images/plus/06-rotate.webp)
*按 R 旋转；需要放大时按住 Alt 滚动滚轮。*

<details>
<summary>更多截图：简洁首页、分类、模组中心和增强设置</summary>

![简洁首页](docs/images/plus/01-home.webp)
*简洁首页保留常用入口。空资料库不会显示内容。*

![按分类浏览封面](docs/images/plus/02-browse.webp)
*先选分类，再浏览这一类的封面。*

![模组中心](docs/images/plus/07-modules.webp)
*管理可选的界面模组。它和片源插件不是一回事。*

![增强设置](docs/images/plus/08-settings.webp)
*按需要调整增强功能。*

</details>

有建议或遇到问题，欢迎到 [GitHub Issues](https://github.com/q1433031046-ship-it/HGhub-Plus/issues) 留言。

[使用边界与免责声明](DISCLAIMER.md) · [许可](LICENSE) · [来源与构建说明](NOTICE.md)

## 使用须知

1. 退出官方客户端和所有 Plus 窗口。首次使用前自行备份 HGhub 资料。只验证了 0.0.11 基线，其他版本先确认兼容性。
2. 完整解压 Windows 64 位 ZIP 到独立目录，启动 HGhub Plus.exe。需要 Windows x64 和 WebView2 Runtime。程序未签名，可选择自行构建。请核对下载来源和 SHA-256。
3. 首页只显示入口。进入分类浏览已有来源。空资料库不会显示内容。鼠标停在封面上，按 Q 或点 ＋ 加入待看；再按 Q 或点 ✓ 移出。正在播放的条目不可移出。输入文字时先点列表空白处退出输入框。播放时 R 旋转、0 复位、Alt 加滚轮缩放。发布日期取决于元数据。
4. 左侧「模组中心」可停用、导出、升级、回退上一版或移除单项。安装本地 .hgmod 时先核对权限和参数。支持选择文件，也可将包放入程序旁的 Mods 目录后打开模组中心预览。确认安装后立即生效。安全模式暂停可选增强。
5. 退出增强版后可直接使用原版。移除解压后的程序只需移除其独立目录及快捷方式。保留共用资料目录，删除它将影响原版。

## 共享资料

两个入口共用 com.hghub.player 下的片源、收藏、进度和有效登录状态。修改和删除会相互影响。**不要双开**。增强版启动时检查 HGhub.exe，原版没有反向保护。增强设置和队列使用 plus.* 独立键。增强版采用手动插件更新。不会保证站点登录长久有效或内容可播放。

## 模组 API 1 / 2

.hgmod 为 UTF-8 JSON 单文件，最大 32 KiB。七个内置声明配置封面批量、失败暂停、日期标记、时长筛选、缩放步长、导航条数和首页样式。运行逻辑由宿主提供。可独立添加快捷筛选、待看进度、近期上传标记和时长标记，示例见 [API](MODS.md)。禁止任意脚本、文件访问、网络和凭证权限。此格式与 HPP 片源插件分开。

## 自行构建

使用 Windows x64、PowerShell 7.2 以上、Git、Node.js 24、pnpm 11、Rust MSVC 1.97、Visual Studio C++ 生成工具、Windows SDK、Edge 和 WebView2。在本仓库源码目录打开 PowerShell，检查脚本与补丁后执行以下命令。构建目录须为尚未创建的独立目录。

```powershell
./Adapt.ps1 -CheckLatest
./Adapt.ps1 -BuildDir D:/HGhubCandidate
```

第一条命令查询上游稳定标签。第二条默认使用固定的 v0.0.11，依次应用补丁、测试并构建。成功后可查看构建目录中的 `verified.json` 和 `src-tauri/target/release/huangguo-client.exe`。本项目使用 PolyForm Noncommercial 1.0.0 许可，仅限许可允许的非商业用途。

## 更新与回退

在 **设置 → 关于 → 检查更新** 手动查询本项目的 GitHub 正式版。检查时会连接 GitHub，找到新版后可打开发布页自行下载。升级前请先退出客户端并备份资料。

打开模组中心时会读取本地 Programs/HGhub 目录及其一级子目录中 HGhub.exe 的产品版本。版本号一致仅表示基线相符。模组中心打开期间每十秒检查程序旁的 Mods 目录，优先展示同一标识的较高版本。审批后原位加载。切换分区或安全模式时重置页面。升级前可导出当前包，上一版本可回退。依赖不满足时，先处理依赖项。异常组件会被停用。

原版更新后继续使用当前宿主，先备份共用资料，避免跨不兼容版本写入。开发者可用 [适配工具](NOTICE.md) 检测官方最新标签、合并、测试并在独立目录构建。新版需经过核验后手动切换，工具不会覆盖安装目录。请勿在旧版 Plus 中保存含 API 2 的设置。

[模组开发说明](MODS.md) 包含 SDK 用法。反馈时请移除个人路径、网址、令牌和观看记录。
