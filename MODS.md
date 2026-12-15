# 声明式模组开发 · Plus 0.3.2

下载仓库源码后在根目录运行。使用 Node.js 24，工具只读写指定的本地 JSON 文件。init 拒绝覆盖已有文件。check 校验一个声明，verify 以默认七项增强为基础，按命令行顺序先安装依赖，再验证目标。sdk.ts 与宿主共用解析、安装、回退、移除及恢复逻辑。catalog.json 只列出内置界面参数。

```powershell
node mod-tool.mjs init quick.hgmod
node mod-tool.mjs check quick.hgmod
node mod-tool.mjs verify quick.hgmod
```

```json
{"id":"local.quick","name":"十分钟起","api":2,"minHost":"0.3.0","kind":"preset","version":"1.0.0","permissions":["media.duration"],"value":10,"requires":{"plus.filter":"1.0.0"},"conflicts":[]}
```

| kind | 显示位置 | 单一权限 | value 整数范围 | 必需依赖 |
|---|---|---|---|---|
| preset | 有筛选栏的列表，单选，再点取消 | media.duration | 最少 1–1440 分钟 | plus.filter |
| counter | 待看面板进度条 | queue.count | 目标 1–9999 条 | plus.queue |
| fresh | 卡片发布时间标记，需准确时间 | media.published | 1–720 小时 | 无 |
| badge | 卡片时长标记 | media.duration | 最少 1–86400 秒 | 无 |

API 2 使用示例中的全部字段。requires 是依赖标识到最低版本的映射，conflicts 为互斥标识数组，各最多 16 项。API 1 自定义包仅支持 badge，去掉 minHost、requires、conflicts 三项并设 api 为 1。版本号为三个 0–9999 的十进制整数，不补零。标识由两个小写英文开头的段组成，用一个点连接，后续可含小写字母、数字和短横线，两段分别为 2–23 和 1–31 个字符。plus 命名空间保留。使用唯一标识，同一标识升级时类型固定且版本递增。

仅支持 UTF-8 JSON，32 KiB 以内。最多安装 32 项（含内置项）。目录扫描读取前 128 项内最多 32 个普通 .hgmod 文件。依赖缺失、循环、版本不足及双向互斥会阻止启用。关闭依赖前请先停用使用它的组件。渲染错误触发组件隔离。安全模式暂停增强功能。组件无法添加脚本、任意 HTML、网络请求、登录或文件访问。公开发布前请用空白资料和本地合成数据验证。
