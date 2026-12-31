# HGhub Plus 更新日志 / Changelog

## 0.6.2 · Windows x64

- 下载：首次保存前先新建或选择下载文件夹；可取消而不启动下载。之后默认使用该目录，可在下载管理中调整。
- 播放标签：每个分区最多保留 32 个视频标签，本机保存顺序及所选分集；播放进度沿用原有本机记录。重开应用时恢复标签，但不自动播放；按需预加载并优先保证当前播放。
- 搜索：聚合搜索最多同时请求 4 个来源，结果分批追加；聚合和普通列表共用筛选，分类分组、分页状态提示更清楚。实际能搜索、加载的内容取决于来源能力。
- 海报：统一日期、清晰度、时长等角标的显示；待看、搜索与列表遇到缺图时可补载或重试。来源没有有效图像时仍可能显示占位图。
- 进度条预览：修复开播后悬停出图迟缓、缓冲变化重复请求和鼠标停留约三秒时预览消失。HLS 预览依次读取相邻分片，避免争用同一预览通道。优先复用主播放已读取的 MP4 开头字节（最多 2 MiB、120 秒），保持主播放优先；播放器会话设有专用预留。因来源访问限制、范围请求、网络或编码等原因，预览可能回退为时间提示。

### English

- Downloads: choose or create a folder on the first download. Canceling does not start a job. Subsequent downloads use the selected folder, which can be changed in the download manager.
- Video tabs: keep up to 32 tabs per section with locally saved order and selected episodes; playback progress continues to use the local watch record. Tabs are restored when the app reopens without automatically playing; background preparation continues to yield to foreground playback.
- Search: aggregate requests run across up to four sources at once and append results in batches. Aggregate and regular lists share filters, with clearer category groups and paging indicators. Results depend on source capabilities.
- Posters: consistent date, resolution and duration badges; recover missing images or retry in queues, search and lists. A placeholder remains when no usable image is available.
- Timeline previews: fixed delayed thumbnails after playback starts, repeated requests on buffer changes and thumbnails disappearing after roughly three seconds of hovering. Read adjacent HLS segments sequentially to avoid contention for the preview slot. Reuse up to 2 MiB of the active MP4 prefix for up to 120 seconds when possible and reserve playback sessions. Network, provider, range support and codec limits may cause timestamp-only fallback.

## 0.6.1 · Windows x64

- 新增进度条悬停画面预览，默认开启，可在模组中心单独关闭；当缓冲不足时自动退回时间提示。
- HLS 智能缓冲：正常目标约 5 分钟，条件允许时最多约 10 分钟；真实显示已缓冲区间，最多保留约 90 秒回看缓冲，采用 256 MiB 软预算。实际效果受来源、码率、网络和内存约束影响。
- 主播放优先，后台标签按需预加载并自动让行、恢复。修复分片已下载却停止后续预取、预览抢占主播放资源、预览失败冷却失效等问题。
- 左右方向键短按统一跳转 5 秒，小窗快进 5 秒；长按临时倍速、松开恢复原速保持不变。

## 0.5.11 · Windows x64

- 收藏、历史和待看优先加载屏幕附近的海报，同时最多处理 4 张，处理完释放图片会话。
- 旧封面失效时，若片源支持，应用会尝试从作品详情获取新地址。仍失败时可单独点「重试」，网络恢复后也会补载。来源拒绝访问或没有可用图片时，可能仍无法显示。
- 默认在本机缓存成功加载的收藏缩略图，容量上限 300 MB，优先淘汰最久未用的图片。历史和待看只复用已收藏作品的缓存。可到「增强设置 → 海报缓存」查看用量、清空或关闭。关闭会清空缓存，已显示的图片仍可查看。取消收藏后，旧缩略图可能保留到清空或自动淘汰。

## 0.5.10 · Windows x64

- 在分类页按 E 打开播放队列后，左右键不会再移动底下的片源焦点。按 Esc、再按 E 或点关闭，焦点会回到原来的按钮。若已转去操作小窗，则保留小窗焦点。
- 修复鼠标点击片源标签边缘时偶尔点不上的问题。分组和片源按钮按下时都保持原尺寸，保留颜色反馈。

## 0.5.9 · Windows x64

- 分类页的分组和片源各占一行。鼠标放在哪一行，滚轮就横向浏览那一行。内容放得下时，左右滚动按钮会隐藏。
- 测速重新排序、延迟文字变长或窗口缩小时，当前选项会保持可见。用键盘浏览时优先显示焦点所在项。
- 按 Tab 进入一行，用左右方向键、Home 或 End 移动焦点，按回车或空格确认。只移动焦点时，当前片源和播放内容保持不变。

## 0.5.8 · Windows x64

- 播放队列点名称、海报、按回车或点「播放全部」时，暂停的视频会从原位置继续，小窗也适用。
- 分类、搜索和队列里的封面加载失败后会自动补载。仍未恢复时，可点「重试」单独刷新这张封面。
- 后台开标签时保留当前标签栏位置。鼠标滚轮可横向浏览，浏览列表和小窗开关固定在左边。标签标题获得焦点后，左右键或 Home、End 移动焦点，回车切换，Delete 关闭。
- 减少大视频分片在客户端和插件间传递时的内存开销，修复部分视频有清单却无法起播的问题。保留原有传输大小和内存限制。

## 0.5.7 · Windows x64

- 查找分集或网络重试期间，手动选集、切线路后，之前的请求即使晚到也不会再切走当前视频或弹出旧错误。
- 队列连播到已经打开并暂停的标签时，大播放器和小窗都会从暂停位置继续。普通切换标签仍保留暂停状态，连播后也可以随时手动暂停。

## 0.5.6 · Windows x64

- 待看队列用上下键选片时，列表滚动不会让停在原地的鼠标抢走选择。名称和海报模式都适用。
- 播放一个列表时，可以清空另一个列表，也可以移除另一列表里的同一作品。正在播放的那一项仍受保护。
- 在其他标签打开选集面板后，当前标签按 Esc 仍能正常返回。开启小窗时会继续播放。
- 从队列再次点击已播完的当前影片，可以从头重播。普通切换标签仍保留暂停状态。
- 连播换片或还原后再次缩小，沿用本次启动期间手动调整的小窗位置和大小。
- 查找分集时遇到网络错误或超时，先尝试其他可用线路，再等待 0.6 秒补试一次。手动点「重新加载」会重新读取详情并查找指定分集。

## 0.5.5 · Windows x64

- 点按或拖动进度条后，可直接按空格暂停或继续，按 / 进入搜索，按 Esc 返回。
- 打开播放队列时，小窗会临时让出空间。小窗口里也能点击关闭和暂停，收起队列后恢复原来的位置与大小。
- 从队列播放时，临时切换到另一标签再返回，原队列可以接着连播。清空队列、换片播放或关闭原标签会取消旧的连播关联。
- 指定分集不在首页时，播放器会轮流查询可翻页的线路，单次最多查询 32 页。找不到目标集会提示重新选择。

## 0.5.4 · Windows x64

- 小窗连播和手动换片都使用对应的播放标签。点标签还原时沿用当前播放器，关掉最后一个播放标签后停止播放。
- 在队列里第一次用中键开标签时，列表位置保持不变。左键点海报或标题即可播放，中键只开后台标签。
- 同一作品的不同分集可单独打开。明确选择的集数优先于历史记录，预加载也跟随选集。
- 用鼠标选中播放标签后，可以直接按空格暂停或继续。

## 0.5.3 · Windows x64

- 在播放队列中，中键点海报、标题或行内空白即可新建后台标签。队列保持打开，当前播放继续。重复点击会定位到已有标签。
- 关闭当前标签会返回最近看过且仍打开的标签。没有可返回的标签时回到列表。关闭后台标签不会打断播放。首页用编号代替片名。
- 开启小窗后，播放中切到搜索、分类、设置或首页，视频自动缩到小窗。暂停时切换仍保持暂停。点原标签或双击小窗可还原。

## 0.5.2 · Windows x64

- 分类和搜索会在接近列表底部时提前请求下一页。正常下滚提前约一屏，快速下滚最多两屏。自动翻页最多同时请求两个来源，播放缓冲不足时缩短提前距离。仍可手动点「加载更多」。
- 左侧「待看」下方新增「播放记录」。复用本机片库，以片源和作品为单位显示最近一次观看，支持列表、海报、按天分组、标题搜索、时间范围、来源和观看状态筛选。
- 点封面续播，中键开后台标签，悬停按 Q 加入或移出待看。可从头播放本集、收藏和批量管理。片源导航按上次观看时间展示尚未看完的作品。
- 「移除」在 Plus 隐藏记录，保留原片库进度。再次观看会重新显示。「清除所选进度」将删除共享片库里所选作品的全部分集进度，操作前会再次确认。收藏和待看保留。
- 「暂停记录」同时暂停 Plus 的本机续播进度写入。片源账号的记录由对应片源管理。

## 0.5.1 · Windows x64

- 测速可以在后台继续。返回页面可查看同一轮进度和完成时间。同一批片源、相同网络备注下，5 分钟内复用结果，仍可手动重测。
- 按打开顺序从新到旧，最多为 3 个待播放标签逐个准备视频开头或续播位置。预加载会向对应来源发起请求、消耗流量。前台缓冲不足、拖动进度条或下载时优先让路。实际缓存量取决于来源。
- ↑ 和 ↓ 每次调整 10 个百分点。↑ 同时解除静音，↓ 保持原静音状态。修复点过静音按钮后方向键失效的问题。

## 0.5.0 · Windows x64

- 播放队列中键点海报、标题或空白处，直接用小窗播放。切换首页、分类、搜索、设置和下载管理时，小窗保持播放。点「＋标签」仍可只打开后台标签。
- 窗口模式下播放标签固定在标题栏下方。悬停被截断的海报标题可查看全文。
- 设置 → 搜索与过滤可屏蔽 AI 短剧、自定义标题关键词。搜索默认只用本机联想。开启在线联想后会将输入发送给最多两个已选来源。
- 新增下载管理。可排队、暂停、继续、取消、重试、打开目录。支持可识别的直连视频和部分未加密的单路 HLS 点播。可在播放页先切换清晰度。请使用 NTFS 目录，仅下载允许保存的内容。退出应用会取消未完成任务。
- 增加本机分类规则和适配图文阅读的能力。需要来源提供对应接口和本机配置，普通视频来源不会自动提取网页。发行包不含片源插件和个人数据。

## 0.4.1 · Windows x64（本机修复，随 0.5.0 公开）

- 拖动播放器进度条后，按 E 仍可开关待看队列。在文字输入框内打字不会触发快捷键。
- 切换待看列表时重新从第一项选择。列表缩短后保持有效选中项，避免按回车时看不到将播放哪一条。
- 清空测速历史会取消尚未结束的检测，防止结果重新写入。关闭每 5 分钟复测时，同时取消本轮后台检测，手动测速仍可用。

## 0.4.0 · Windows x64

- 按 E 打开或收起待看。新建并选定列表后，封面 Q 和详情页默认加入当前列表。可切换名称或海报视图，查看来源、已记录的进度和右下角延迟。用 ↑ ↓ 选择、回车播放，中键点标题或点「＋标签」在后台打开。
- 进入「测速」后开始全体检测。首次进入默认开启每 5 分钟复测，可随时关闭。可用网络备注区分节点，本机保留最近 30 次结果。毫秒数反映列表响应时间，播放页的 KB/s 或 MB/s 显示当前会话的接收速率。
- 切换页面时短暂保留分类和搜索，最近 3 个打开过的播放标签保留播放器。后台标签暂停播放，回首页会清空标签。失效的播放地址可能需要重新加载。
- 短按左右键后退 5 秒、前进 3 秒。长按任一方向临时加速，默认 3 倍，可在增强设置中调整。上下键调音量。画面菜单增加水平镜像，增强缓冲条对比度并调大 HLS 前向缓冲目标。
- 播放页增加直连文件下载。需系统支持文件保存窗口，请仅保存有权下载的内容。分段流不支持，切换影片会中止下载。
- 设置可开启启动时检查及空闲时自动安装插件更新。插件中心可单独暂停，已有上一版备份时可一键回退并暂停。自动安装会运行第三方代码，请只启用可信来源。

## 0.3.8 · Windows x64

- 左侧「测速」进入后自动检测，逐条显示响应时间和状态。置顶优先，其余按有效列表返回耗时排序。跨分区检测，其他分区的片源名称默认收起。列表耗时不代表视频带宽。
- 在已有日期筛选的列表选择「自定义日期」。支持只填一端或选择任意起止日期，包含结束当天。仅筛选已加载且提供发布时间的条目。
- 在「增强设置」开启「屏蔽 AI 短剧（按标题）」。默认关闭，匹配标题中的 AI 短剧字样，不做画面识别。
- 中键点分类或搜索封面只新建顶部后台标签，点击标签才打开影片。可用 × 或中键关闭标签。标签栏和增强设置均可切换返回列表时的小窗播放。标签仅在本次浏览期间保留，回首页或切换分区会清空。

### English

Open Speed in the sidebar for automatic list checks and ranked results. Choose custom dates, optionally hide titles marked as AI short dramas, and middle-click covers to add background tabs without starting playback. Mini player behavior is independently configurable.

## 0.3.7 · Windows x64

- 在「分类」或「片源导航」点击「全体测速」，跨分区检测已启用、状态可用且内容偏好允许的片源。手动触发，最多同时测 3 个，单源 8 秒超时，可中途停止。
- 置顶片源保留原顺序，其余按取得非空列表的耗时排序。空列表、需登录、超时、请求失败和无列表接口分别标记。
- 结果仅在本次运行中保留。耗时包含插件处理时间，不测带宽，也不保证视频可播放。

### English

- Added an on-demand batch list check across zones. Pinned sources stay first, followed by successful responses ordered by elapsed time. Results are session-only.

## 0.3.6 · Windows x64

- 普通视频播放时点返回可在应用内小窗继续观看。支持移动、调整大小、暂停、前进 3 秒、双击还原和关闭。在增强设置中可关闭此功能。
- 修复搜索结果按 Q 加入或移出待看。改善进度条边缘点击和拖动，右方向键前进 3 秒，左方向键后退 5 秒。
- 详情页和播放页提供「在浏览器中打开原片」。首次解析后请核对域名，片源需要提供有效的 HTTPS 网页。

### English

- Keep watching while browsing with the optional mini player. Search cards support Q. Improved seeking and added original-page access during normal playback.

## 0.3.5 · Windows x64

- 待看队列显示片源名称。名称为空或插件已移除时显示原编号，方便识别已有条目。队列顺序、播放进度和数据格式保持不变。
- 项目首页提供带版本号的 Windows 便携版直链，并区分增强版、上游兼容版本和开发者源码包。

### English

- Show source names in the queue, falling back to IDs when unavailable. Queue data, playback and ordering are unchanged.
- Add a versioned Windows ZIP link and clarify which files are for developers.

## 0.3.4 · Windows x64

- 修复首播失败时点击「重新加载」无反应的问题。换集失败后，重试会请求刚选的分集，并保留该次播放选择。
- 封面图片加载失败后，等 4 秒补试一次。网络恢复时只重试仍失败的封面，已显示的图片保持原位。
- 「打开原网页」按钮标出目标域名。请在打开前核对域名，第三方网站的内容和后续跳转由网站控制。
- 侧栏、模组中心、设置与 Windows 产品版本统一为 Plus 0.3.4。上游基线仍为 HGhub 0.0.11。手动检查更新改查本项目的正式版。

### English

- Retry the intended episode after startup or episode selection fails. Retry broken covers on a timer and when the network returns, without replacing healthy images.
- Show the destination host before opening the original page. Align Plus version labels and check this repository for releases. Upstream remains HGhub 0.0.11.

## 0.3.3 · Windows x64

- 播放失败时，如果片源提供可直接打开的 HTTPS 原网页，会显示「打开原网页」。点击后才用默认浏览器打开当前视频原页。
- 只有媒体流、链接附带查询参数或网页地址不可用时，不显示此入口；不会自动跳转或交给浏览器播放临时流。

### English

- On playback failure, offer to open a source-provided HTTPS page in the default browser. The app never opens it automatically or substitutes a media stream.

## 0.3.2 · Windows x64

- 待看支持双向切换：按 Q 或点 ＋ 加入，再按 Q 或点 ✓ 移出。正在播放的项目不会被误删。
- 封面请求失败后允许补载：网络恢复可重新请求，也会尝试一次延时补载，不用重新打开页面。
- 片源导航与分类页使用同一份可浏览来源列表，避免点击后落到其他来源。
- 正式版的片源插件更新提示与手动更新行为一致，不再提示自动安装。
- 未改上游基线 v0.0.11、共享资料格式或待看数据。便携包不含片源插件、账号、订阅、个人数据或测试依赖。

### English

- Toggle the watch queue with Q or the card button; the active item is protected.
- Retry failed cover requests after connectivity returns, with one delayed retry.
- Keep source navigation and the category picker aligned with the same supported sources.
- Show a manual-update notice in production, consistent with actual plugin update behavior.

## Previous releases

See the [GitHub release history](https://github.com/q1433031046-ship-it/HGhub-Plus/releases) for v0.3.1 and earlier.
