# NeuroBrief — 脑解码论文简报

追踪 fMRI、EEG、跨被试泛化、生成式脑编解码与模型驱动发现。

## 运行

要求 Node.js >=22.13、Linux、curl、flock、GNU timeout。

```sh
npm run install:ci
npm run dev
npm run build
node --test tests/rendered-html.test.mjs
```

生产应用使用 React / Vinext，输出 Cloudflare Worker 到 `dist/server/index.js`。
`.openai/hosting.json` 标识既有 Sites 项目；发布应保留该项目身份与访问权限。

## 内容与证据

- `app/digest-data.ts`：简报与归档。
- `app/*-data.ts`：会议、期刊专题。
- `app/paper-library.ts`：统一站内阅读入口。
- `app/research-evidence.ts`：单独核验的实验条件与原文出处。
- `research-audits/`：核验记录。
- `/explore`：全站搜索、收录分布、证据矩阵、最多四篇对比。

未核实不等于能力不存在；摘要级记录不能替代全文实验核验。
阅读状态保存在浏览器，提供 JSON 导入导出，不跨设备自动同步。

## 发布关系

Sites 是当前生产内容源；`neurobrief.pages.dev` 代理原站。
GitHub 根目录仍保留历史静态导出及代理入口，当前生产源码归档在 `site-source/`。
进入 GitHub 归档开发时，先 `cd site-source`。归档更新不等于 Sites 发布，也不代表持续自动同步已配置。
