# GrowthForge CN（增长工坊）

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![License](https://img.shields.io/badge/License-MIT-green)

面向中文创作者和中小企业的 AI 增长自动化工具：自动生成短视频脚本、分镜、营销文案、商机外联草稿和 SEO/GEO 内容包。

## Screenshots
- `docs/screenshot-home.png`（占位）

## Why this exists
中文创作者和本地业务主常常缺少可直接执行的增长素材。本项目提供零登录、零数据库、可离线试用（Mock 模式）的内容生产工具。

## Features
- 中文优先的增长活动生成器
- 短视频内容工厂、社交内容包、SEO/GEO 优化、外联草稿
- AI provider 抽象层（Mock / OpenAI-compatible / 预留 Anthropic / 本地模型）
- 一键复制与导出 Markdown/JSON
- 无 API Key 也能用（Mock Generate）

## Demo workflow
1. 选择活动类型
2. 填写产品、客户、平台、语气与额外要求
3. 点击生成
4. 在右侧分页查看结果
5. 导出 Markdown/JSON

## Installation
```bash
npm install
npm run dev
```

## Environment variables
复制 `.env.example` 到 `.env.local`：
```bash
cp .env.example .env.local
```
默认 `AI_PROVIDER=mock` 即可直接试用。

## Deployment
### Vercel
1. Import repository
2. Framework preset: Next.js
3. 配置环境变量后部署

### Cloudflare Pages
1. Connect repository
2. Build command: `npm run build`
3. Output directory: `.next`
4. 配置环境变量并发布

## Sample campaign
- 产品：本地家政服务
- 客群：一线城市双职工家庭
- 平台：抖音 / 小红书 / 微信视频号
- 目标：7天获得 30 个有效咨询

## Compliance notes
- 本项目不提供自动发送邮件或私信功能。
- 本项目不抓取私有数据。
- 外联模块仅提供“可审核草稿”，用户需自行承担合规责任并遵守平台规则及当地法律。

## Roadmap
- [ ] CLI 批量导出
- [ ] Anthropic-compatible provider
- [ ] Local model adapter
- [ ] Prompt 模板市场

## Contributing
欢迎提交 Issue / PR：
- 描述你的场景与预期结果
- 提交前运行 `npm run build`
- 新模块请补充 README 示例
