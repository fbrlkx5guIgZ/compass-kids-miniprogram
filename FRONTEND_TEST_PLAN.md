# 前端测试方案

更新时间：2026-11-29

## 现状

仓库虽然配置了 Jest，但现有 `__tests__` 主要针对 Node/Express/MySQL 后端接口。小程序目录没有独立前端测试入口，也没有页面逻辑单元测试。因此 `npm test` 通过不代表小程序前端已验证。

## 优先验证的逻辑

- 重置周期和完成资格判断；
- 基础关/提升关次数展示；
- `total/complete` 到三颗星的映射；
- 课程列表按唯一键合并并保持位置；
- 旧响应晚到时不能覆盖新状态。

## 分层方案

### 1. 纯函数单元测试

把页面中的状态计算抽成不依赖 `wx`、`getApp` 和网络的纯函数，建议放在 `utils/course-state.js`：

- `getLessonStarScore(lessoninfo)`；
- `getLessonKey(lesson)`；
- `mergeLessonList(existing, incoming)`；
- `resolveCompletionCount(previous, response, flags)`；
- `applyResetState(lesson)`。

这一层用 Jest 运行，速度快且无需启动微信开发者工具。

### 2. 页面适配测试

页面只负责把接口响应交给纯函数，再把结果传给 `setData`。用 Jest mock：`wx.request`、`wx.showModal`、`wx.setStorageSync` 和 `getApp().request`。重点覆盖重置成功/失败、旧响应晚到和重复完成。

### 3. 接口契约测试

沿用现有后端 Jest/Supertest 测试，验证状态码、必需字段和幂等性。不能使用生产数据作为自动化测试数据库。

### 4. 微信开发者工具手工验收

自动化不可靠覆盖授权、滚动、音频、录音、页面跳转和真实 Network。相关改动必须手工验证：重置请求、资源响应 flags、课程内星级、课程外卡片星级和次数变化。

## 测试数据

每个核心接口至少准备四组 fixture：首次完成、重置后完成、全部完成后重复完成、失败响应。fixture 不得包含真实 token、手机号或学生信息。

## 落地顺序

1. 抽出星级计算和课程唯一键合并函数；
2. 补纯函数 Jest 测试；
3. 抽出次数/重置状态解析函数并测试；
4. 增加 checkpointlist、mylesson 的最小页面适配测试；
5. 补后端契约测试和开发者工具手工清单。

## 验收标准

- 前端测试不启动微信开发者工具、不需要真实 token、不访问生产接口；
- 每个状态分支都有 fixture 和断言；
- 功能改动仍需通过 `node --check`、必要的 WXML/WXSS 检查和开发预览。

