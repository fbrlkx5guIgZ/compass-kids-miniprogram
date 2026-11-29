# 小程序接口盘点

更新时间：2026-11-29

本文只记录当前小程序代码中实际调用的业务接口。字段含义以代码和已观察到的 XHR 为准；未抓到后端实现或完整响应的字段标记为“待后端确认”，不能据此新增接口。

## 认证与用户

| 接口 | 调用位置 | 用途 | 备注 |
| --- | --- | --- | --- |
| `POST /login` | `pages/login` | 账号登录 | 返回 token；由 `app.request` 自动补 token |
| `/Vapp/User/userAuthAction` | `pages/home` | 登录/认证回调 | 需核对当前是否仍被入口使用 |
| `/Vapp/User/sendVerifyAction` | `pages/register` | 注册短信验证码 | 注册流程 |
| `/Vapp/User/regUserAction` | `pages/register` | 注册账号 | 注册完成后建立登录态 |
| `/Vapp/User/resetUserAction` | `pages/resetpassword`、注册旧流程 | 重置密码 | 当前使用微信手机号授权得到的 `phoneCode`，不是短信验证码 |
| `/Vapp/User/getUserInfo` | `pages/useredit` | 读取基本信息 | 页面展示来源 |
| `/Vapp/User/exitUserInfo` | `pages/useredit` | 修改基本信息 | 邮寄地址等字段需以响应确认 |
| `/Vapp/User/editUserImg` | `pages/useredit`、`pages/my` | 修改头像 | 上传凭证来自七牛接口 |
| `/Vapp/User/getRlTagAction` | `pages/my` | 获取用户标签/角色 | |
| `/Vapp/User/refreshUserAction` | `pages/my` | 刷新用户资料 | 当前部分旧代码仍保留 |
| `/api/students` | `pages/my` | 学员列表、创建/更新/删除学员 | 删除行为需用真实 Network 验证 |

## 课程、关卡、次数与星级

| 接口 | 方法/调用位置 | 用途 | 关键字段 |
| --- | --- | --- | --- |
| `/Vapp/Lesson/getEndLessonList` | `pages/mylesson` | 课程列表 | `lessonid/starttime/classid/cclassid` 唯一定位；`total/complete` 显示课程星级 |
| `/Vapp/Lesson/getLessonBook` | `pages/mylesson` | 进入课程前获取课程数据 | 不负责完成计数 |
| `/Vapp/Lesson/getEndLesson` | `checkpointlist`、`homeworkwall` | 查询课程摘要 | `lessoninfo`、课程星级来源之一 |
| `/Vapp/Prereview/getPrereviewResource` | `checkpointlist` | 查询关卡列表及当前状态 | `partList/count/lock/ycompnum/compnum/yxresetflg/fxresetflg/lessoninfo` |
| `/Vapp/Prereview/getPrereviewResourceNew` | `package/pages/prereview` | 词汇精听资源 | 新版资源读取 |
| `/Vapp/Prereview/addPrereviewLock` | 所有关卡完成页、管理员一键完成 | 写入某一环节完成状态 | `lessonno/classtype/level/type/lessonid/lock/count_lock`；是否增加次数由后端响应状态/标志决定 |
| `/Vapp/Prereview/resetLock` | `checkpointlist` | 重置课程关卡状态 | 当前成功后重新读取资源；重置写入由该接口完成 |
| `/Vapp/Prereview/preIsFinished` | `checkpointlist`、`listenbook`、`prereview` | 判断课程/环节是否完成 | 用于结束页路由，不应再跳已废除的报告接口 |
| `/Vapp/Lesson/getReplayLessonUrl` | `checkpointlist` | 获取回放地址 | |

### 前端状态规则

1. 后端接口负责持久化和返回真实状态；前端负责根据返回的完成/重置标志组织页面状态。
2. `addPrereviewLock` 成功后，前端不得直接 `+1` 次数。应结合当前周期是否被重置、是否首次完成，以及响应中的 `ycompnum/compnum` 更新展示。
3. `total` 有效时按分数显示星级；没有 `total` 时仅在后端 `complete=1` 时按满星兜底。
4. `resetLock` 成功后，前端可立即清理当前课程的展示星级；课程卡片更新使用同一课程唯一键，不能伪造新的完成次数。

## 练习与内容记录

| 接口 | 用途 |
| --- | --- |
| `/Vapp/Challenge/getExamPart` | 获取听音/闯关题目 |
| `/Vapp/Challenge/addQuestionRecord` | 保存题目作答记录 |
| `/Vapp/Challenge/addPartResult` | 保存环节结果 |
| `/Vbook/Challenge/examPartSuspend` | 暂停环节 |
| `/Vapp/Exam/startExamNew` | 开始考试 |
| `/Vapp/Exam/checkReport` | 查询考试结果；不等同已废除的课程学习报告 |
| `/Vapp/Exam/insertPicPartToHw` | 将图片环节写入作业 |
| `/Vapp/Prereview/wrongQuestionRecord` | 错题记录 |
| `/Vbook/Challenge/getSumCardPhoto` | 获取总结卡片图片 |
| `/Vbook/Book/getBookSource` | 获取绘本内容 |
| `/Vbook/Book/getSrcBookAction` | 获取来源绘本 |
| `/Vbook/Book/addReadingAction` | 保存阅读行为 |
| `/Vbook/Book/addOpusLikesAction` | 点赞作品 |
| `/Vapp/Book/addOpusAction` / `releaseOpusAction` / `delOpusAction` | 录绘本作品增删发布 |
| `/Vapp/Book/addSourceScore` / `updateAudioUrl` | 保存作品评分、音频地址 |
| `/Vbook/Book/getRcordData` | 获取录音数据 |
| `/Vbook/Savephoto/getRecordPhoto` | 获取/保存录音照片 |

## 作业、互动与统计

| 接口 | 用途 |
| --- | --- |
| `/Vapp/Prereview/getHomeworkList` | 作业墙列表 |
| `/Vapp/Prereview/likeAction` | 作业点赞 |
| `/Vapp/Lesson/lessonStatistics/type/json` | 课程统计 |
| `/Vapp/Index/getIndexData` | 首页数据 |
| `/Vapp/Index/setInteflg` | 首页互动/积分标志 |
| `/Vapp/Interaction/giveFlower` | 送花 |
| `/Vapp/Interaction/commentAction` / `deleteComment` | 评论增删 |
| `/Vapp/Book/addOpusBrowsingAction` | 作品浏览记录 |
| `/Vbook/User/shareSuccessAction` / `GoldCoinChangeAction` | 分享奖励、金币变更 |

## 文件与外部服务

| 接口 | 用途 |
| --- | --- |
| `/Api/Qiniu/getUploadTokenNkImg` | 用户头像/图片上传凭证 |
| `/Api/Qiniu/getUploadToken98kid` | 录绘本音频/作品上传凭证 |
| `/Vapp/Index/getComWebViewUrl` | 获取外部网页地址 |
| `/setTime` | 设置学习时间 |

## 当前重置链路结论

当前正确链路应为：

```text
点击重置
  -> POST /Vapp/Prereview/resetLock（后端持久化）
  -> GET /Vapp/Prereview/getPrereviewResource（读取新 flags、次数、星级）
  -> 前端按响应更新关卡页
  -> 前端按课程唯一键同步课程列表卡片
```

如果后端返回的 `getPrereviewResource` 已经是新状态，但 `getEndLessonList` 仍是旧状态，前端可以暂时用本地状态同步展示；这不是第二次写后端。只有当 Network 证明 `resetLock` 没有持久化或字段不完整时，才需要后端补充专用返回字段或接口，不能用 `addPrereviewLock` 冒充重置接口。

## 待后端确认

- `yxresetflg`、`fxresetflg` 的精确定义及取值类型。
- `ycompnum`、`compnum` 是累计次数还是当前重置周期次数。
- `resetLock` 成功响应是否包含更新后的课程摘要。
- `addPrereviewLock` 的 `lock` 与 `count_lock` 是索引、当前完成数还是总环节数。
- `getEndLessonList` 的缓存/延迟时间，以及是否支持按 `lessonid` 强制刷新。
- `/api/students` 的删除接口响应是否真正完成删除。

