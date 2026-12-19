# HGhub Plus 更新日志 / Changelog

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
