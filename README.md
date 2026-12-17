# Compass Kids 小程序

历史来源、功能演进、整合基线与来源对应见 [HISTORY.md](HISTORY.md)；机器可读关系见 [history/lineage.json](history/lineage.json)。

Compass Kids 是儿童课程学习小程序，包含课程列表、关卡学习、绘本播放与录音、课程管理和个人信息维护。

本仓库是自包含的微信小程序源码，不依赖历史重建工作区、归档目录或其他 Compass Kids 仓库中的文件。

## 项目结构

- `pages/`：主包页面，包括课程列表、登录注册、个人中心和用户资料。
- `package/pages/`：分包学习页面，包括关卡、预习、测评、绘本和作业功能。
- `components/`：录音、日历、下载提示等共享组件。
- `static/`：图片、音频和其他静态资源。
- `app.js`：全局 API 基址、登录 token 和应用级请求封装。

迁移时不复制 `project.private.config.json`、`node_modules`、编辑器目录、缓存和构建产物；这些内容必须按需在获准的环境中生成。

## 前端测试

当前仓库的 Jest 测试主要覆盖后端接口；小程序前端测试方案见 [FRONTEND_TEST_PLAN.md](FRONTEND_TEST_PLAN.md)。后续先测试不依赖微信运行时的课程状态纯函数，再测试页面适配和接口契约。不要用真实生产 token 或生产接口作为自动化测试输入。

课程进度状态由 `app.js` 的 keyed lesson store 统一管理。页面通过 `setLessonState/getLessonState/subscribeLessonState` 双向同步课程星级、完成标志和次数展示；后端响应仍是持久化状态来源。

当前课程星星不使用分数接口：直接绑定后端基础关/提升关完成次数（`ycompnum`、`compnum`），两者均未完成为 0 星，完成其一为 2 星，完成二者为 3 星。分数到星级的细分规则待后端能力实现后再恢复。重置接口尚未实现，生产环境隐藏入口，开发/体验环境仅展示不可用说明。

## 本地开发

1. 将 `deployment.config.example.json` 复制为被 Git 忽略的 `deployment.config.json`，分别填写开发版、体验版和正式版的 AppID及公开域名；不得填写密钥或 token。
2. 运行 `npm run build:develop`，使用微信开发者工具导入 `.release/develop`。不要直接上传源码根目录，源码中的 `example.com` 是开源占位符。
3. 后端 API、对象存储和微信平台是明确的外部运行依赖，不需要其他本地仓库源码。
4. 修改后先运行 `npm run check`，再重新构建开发包并发送开发预览。

常用检查：

```text
npm run check
wechatide compile_wxml --project <project> --file-path pages/<page>/<page>.wxml
wechatide compile_wxss --project <project> --file-path pages/<page>/<page>.wxss
wechatide auto_preview --project <project>
```

## 认证说明

- 账号密码登录写入本地 `token`，课程接口通过 `app.request` 自动携带 token。
- 认证 token 统一通过 `app.getAuthToken()`、`app.setAuthToken()` 和 `app.clearAuth()` 读取、写入和清理；页面不应直接把 `globalData.token` 当作用户对象。
- 注册与忘记密码是两个独立页面。
- 忘记密码使用微信手机号授权 `getPhoneNumber`，前端将一次性 `phoneCode` 交给后端换取手机号；后端接口必须支持该字段。
- 微信授权登录和微信绑定功能已移除。
- `zread_userid` 是学习内容使用的学员/绘本用户 ID，不等同于登录 token；旧的 `session` storage 已废弃，不应再写入。

## 版本与发布

开发预览、体验版上传和正式发布是三个不同动作。默认只发送开发预览；上传体验版或发布生产需要单独确认。

### 更新流程

每个功能完成后按以下顺序处理：

1. 在 `CHANGELOG.md` 的 `Unreleased` 下记录用户可见变化、接口依赖和已知限制。
2. 运行 JavaScript、WXML/WXSS 和 `git diff --check` 检查。
3. 发送开发预览；开发预览不代表体验版或生产版。
4. 按单一功能提交 Git，提交信息使用 `fix:`、`feat:`、`refactor:`、`docs:` 或 `chore:`。
5. 用户确认发布后，递增版本号，将 `Unreleased` 移到带日期的版本章节。
6. 在 CHANGELOG 的发布记录表中填写提交号、预览/体验版/生产状态和阻塞项。

上传体验版前运行 `npm run build:trial` 并导入 `.release/trial`；正式上传前运行 `npm run build:release` 并导入 `.release/release`。构建会拒绝缺失配置、`example.com`、`touristappid`、`localhost` 和非 HTTPS 域名。真实部署配置及生成目录均不得提交 Git。

README 只在项目结构、开发命令、接口约定、配置方式或发布流程变化时更新；普通 bug 修复只更新 CHANGELOG。

每次任务结束都要记录变更文件、用户可见行为、UI 元素与依据、使用组件、检查结果、预览结果、提交号以及远程推送状态。环境迁移和规则变更必须先作为独立提交完成，再开始后续功能提交。

### 版本规则

版本号采用 `MAJOR.MINOR.PATCH`：不兼容变更递增 MAJOR，新功能递增 MINOR，兼容性修复递增 PATCH。开发预览不递增正式版本号，微信上传版本必须与发布记录一致。

发布前必须确认没有把 token、私钥、`project.private.config.json` 或本地调试地址加入版本库。

