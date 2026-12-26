# logistics-web

物流智能客服系统 · Vue 3 客服工作台与运营管理看板。面向客服人员，提供会话处理、工单建议与确认、异常统计与运营看板。

> 所属毕业设计：面向第三方物流的智能客服系统（山东大学）

## 技术栈

- Vue 3（`<script setup>`）
- Vite
- Element Plus
- Vite 代理 `/api` 转发至本地后端

## 主要功能

| 模块 | 内容 |
| --- | --- |
| 客服工作台 | 会话、关联运单、快捷回复 |
| 工单处理 | 工单建议、证据展开、人工修改及确认 |
| 运营看板 | 异常类型、处理时长、赔付统计 |

## 端口与启动

- 开发端口：`5173`
- 启动器约定：`web.cmd` 使用项目内 `node_modules/vite/bin/vite.js`
- 首次安装：在项目目录执行 `npm ci`（需先有 `package-lock.json`）
- 联调时可将构建后的 `dist` 交给后端 lite 托管，关闭 Vite

## 开发顺序与验收

1. 先做会话、关联运单和快捷回复
2. 再做工单建议、证据展开、人工修改及确认
3. 最后做异常类型、时长、赔付看板
4. 先使用固定 JSON 数据开发，再由 Vite 代理 `/api` 到本地后端联调
5. 联调时可将构建后的 `dist` 交给 lite 托管，关闭 Vite
6. 页面需核对：正常、空数据、加载中、失败和重试

## 接口契约约定

- 与后端对接基础字段：`requestId`、`waybillId`、`ticketId`、`status`、`updatedAt`、`errorCode`
- 时间字段统一带时区
- 禁止前端自行指定其他客户合同，客户与知识域绑定由后端处理

## 仓库地址

- GitHub：`git@github.com:Vivian20041020/logistics-web.git`

## 相关仓库

- [logistics-backend](../logistics-backend) — Spring Cloud 后端服务（8080）
- [logistics-miniprogram](../logistics-miniprogram) — 微信小程序客户端
- [logistics-ai](../logistics-ai) — AI 推理 / RAG / 多智能体服务（8100）
- [logistics-ocr](../logistics-ocr) — 面单 OCR 识别服务（8200）

## 提交规范

提交前必须排除：`.env`、密钥、内部地址、日志、面单照片、真实合同、模型权重及虚拟环境。
