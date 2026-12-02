# MoeRanker（非官方数据更新与改进分支 / Unofficial Fork）

Moe attribute sorter —— 本仓库是基于原作者 **[Zzzzzzyt/MoeRanker](https://github.com/Zzzzzzyt/MoeRanker)**（[MIT License](./LICENSE)）的非官方 Fork 分支。

## 版权与更新声明

- **原作者归属**：核心评分机制、预测推荐算法、原始架构及主要页面设计均归原作者 **Zzzyt** 所有（`Copyright (c) 2023 Zzzyt`），完整保留原 [LICENSE](./LICENSE)。
- **AI 辅助改进声明**：本分支在**不改动核心算法**的前提下，仅进行了数据集维护更新与部分前端体验优化及 Bug 修复；相关数据抓取适配、子集整理、前端改进与测试验证均由 **AI（Antigravity）辅助完成**。
- **数据来源致谢**：
  - 数据构建管线来自 [Zzzzzzyt/moegirl-dataset](https://github.com/Zzzzzzyt/moegirl-dataset)（MIT License）。
  - 角色与属性元数据源自[萌娘百科](https://zh.moegirl.org.cn/Mainpage)（截止至 `2026/12/02`）与 [Bangumi Archive](https://bgm.tv/)（截止至 `2026/12/01`），头像通过浏览器直接外链加载 Bangumi 公开图片接口，不二次打包分发图片。

## 本分支主要更新（v1.6.1）

- **数据集更新（v1.6.0）**：收录角色增至 `49,411`、属性 `2,861`、萌百→Bangumi 映射 `29,294`；
- **新增 10 个作品子集**：明日方舟：终末地、重返未来：1999、无期迷途、胜利女神：妮姬、战双帕弥什、葬送的芙莉莲、鬼灭之刃、电锯人、Re:从零开始的异世界生活、无职转生；
- **手机端适配与体验优化（v1.6.1）**：修复窄屏横向溢出与布局错位、改为移动端评分网格、收窄图片预加载并发以降低弱网超时，并新增可选的**图片反代地址设置**（附最小反代脚本 [proxy/cloudflare-worker.js](./proxy/cloudflare-worker.js)）；
- **前端功能与修复**：子集搜索与清空、键盘快捷键评分（`0-9` / `=` / `+` / `Space` / `Backspace`）、完整筛选状态 `localStorage` 持久化、头像加载失败兜底图及若干已知 Bug 修复。

## 自建图片反代（可选）

如果无代理环境下无法直连 Bangumi 图床，可将 [proxy/cloudflare-worker.js](./proxy/cloudflare-worker.js) 部署到 Cloudflare Workers（建议绑定自己的域名以改善国内直连），然后在网页“图片反代”输入框填入你的域名（如 `https://img.example.com`）即可。
