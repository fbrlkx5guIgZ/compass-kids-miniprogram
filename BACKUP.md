# 备份与恢复

小程序源码、静态资源和公开配置均可从 Git 重建，不需要另做源码压缩包。微信平台环境不能只靠 Git 恢复。

## 密码管理器保存项

- 小程序 AppID、管理员账号和发布权限责任人。
- request、uploadFile、downloadFile、web-view 合法域名清单。
- 当前生产 API/资源域名及对应 Server/COS 条目引用。
- 当前线上版本号、上传说明、Git commit、审核/发布时间和回滚版本。
- 微信后台隐私保护指引、手机号等受限能力的审批状态。

不要保存用户 token、手机号、openid 列表或 `project.private.config.json`。开发者工具私有设置可重新生成；真实 AppID 通过本机私有配置或受控发布流程注入。

## 变更时机与恢复验证

- 每次微信后台域名、权限、隐私声明或发布账号变化后更新密码管理器条目。
- 每次体验版/正式版上传后记录版本号和 commit。
- 恢复时从 Git 干净检出，注入获准 AppID和环境配置，运行 `npm run check`，再用微信开发者工具完成全部 WXML/WXSS 编译和核心流程体验版验证。
- 已废除功能不因恢复旧环境而重新开放；端点恢复必须对应新的 Server 契约和独立功能提交。

## 自动化接口

使用 `node ops/backup/export.js --output <新目录> --platform <私有平台清单>` 生成快照，再以 `node ops/backup/verify.js --input <快照>` 验证。平台清单至少包含 AppID、发布版本和对应 Git commit；公开结构示例见 `ops/backup/platform.example.json`。脚本不登录微信后台，也不会自动收集开发者个人配置。

`node ops/backup/restore.js --input <快照> --output <新目录>` 只把验证后的平台清单恢复到隔离目录，不修改微信后台、开发者工具或项目配置。
