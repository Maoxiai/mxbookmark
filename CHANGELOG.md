# 更新日志

**MxBookmark（猫夏AI书签管理器）** 的重要变更记录在此文件中。

格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [1.0.0] - 2026-12-31

首个正式版本。

### 新增

- **猫夏AI书签管理器 / MxBookmark 品牌**：全新的中文与英文名称、猫咪图标、中文 README 和隐私说明。
- **AI 书签助手**：支持自然语言整理、差异预览、逐项选择、撤销快照和断点续跑。
- **全根目录整理**：同时支持书签栏、其他书签和移动设备书签，并可跨根目录整理到书签栏或指定位置。
- **收件箱**：支持单条和批量 AI 整理，自动精简标题并复用目标文件夹。
- **书签医生**：支持重复项、相似书签、跟踪参数、HTTP 升级、404 失效链接和空文件夹检查。
- **书签库与洞察**：提供树形和表格视图、健康评分、域名与收藏时间分析，以及 CSV/JSON 导出。
- **本地回收站**：删除内容可恢复，并可按设置的保留时间自动清理。
- **九种界面语言**：简体中文、English、日本語、한국어、Español、Français、Deutsch、Русский、Türkçe。
- **本地优先与 BYOK**：支持 Google Gemini、OpenAI、Anthropic、xAI、Groq 和 DeepSeek，密钥与书签数据保存在本地。

### 工程

- 使用 WXT、React 19、TypeScript 和 Tailwind CSS v4 构建 Chrome MV3 与 Firefox 版本。
- 配置格式检查、TypeScript 类型检查、Oxlint、CI 构建、版本标签校验和 GitHub Release 自动发布流程。
