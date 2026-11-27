# Compass Kids 小程序

Compass Kids 是儿童课程学习小程序，包含课程列表、关卡学习、绘本播放与录音、课程管理和个人信息维护。

## 项目结构

- `pages/`：主包页面，包括课程列表、登录注册、个人中心和用户资料。
- `package/pages/`：分包学习页面，包括关卡、预习、测评、绘本和作业功能。
- `components/`：录音、日历、下载提示等共享组件。
- `static/`：图片、音频和其他静态资源。
- `app.js`：全局 API 基址、登录 token 和应用级请求封装。

## 本地开发

1. 使用微信开发者工具导入项目根目录。
2. 确认 `project.config.json` 中的 AppID 和 `miniprogramRoot`。
3. 后端接口未部署时，只能连接本地实例或已配置的测试环境；不要把测试地址提交到生产配置。
4. 修改后先在开发者工具编译，再使用 `auto_preview` 发送开发预览。

常用检查：

```text
node --check pages/<page>/<page>.js
wechatide compile_wxml --project <project> --file-path pages/<page>/<page>.wxml
wechatide compile_wxss --project <project> --file-path pages/<page>/<page>.wxss
wechatide auto_preview --project <project>
```

## 认证说明

- 账号密码登录写入本地 `token`，课程接口通过 `app.request` 自动携带 token。
- 注册与忘记密码是两个独立页面。
- 忘记密码使用微信手机号授权 `getPhoneNumber`，前端将一次性 `phoneCode` 交给后端换取手机号；后端接口必须支持该字段。
- 微信授权登录和微信绑定功能已移除。

## 版本与发布

开发预览、体验版上传和正式发布是三个不同动作。默认只发送开发预览；上传体验版或发布生产需要单独确认。

每个功能完成后应先更新 `CHANGELOG.md`，再按功能拆分提交。提交前必须确认没有把 token、私钥、`project.private.config.json` 或本地调试地址加入版本库。

