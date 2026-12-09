# CK-MINI：功能历史与双向来源

记录族：`CK-HISTORY-20261208-01`；修订 2；2026-12-08。具体映射和来源版本见本仓 [history/lineage.json](history/lineage.json)，不依赖原工作区文件。正常安装、开发、部署和备份说明仍在 README.md、BACKUP.md 及既有项目文档。

## 归档反向入口

对应冻结归档记录 `CK-ARCHIVE-20261202`，来源单元 `CK-SRC-001`、`CK-SRC-002`、`CK-SRC-005`、`CK-SRC-008`。在归档内按归档编号 → 来源编号 → `CK-MINI` 查找本成果的当前提交、bundle 和校验记录。归档可迁移，固定编号不变。公开落点为 GitHub `fbrlkx5guIgZ/compass-kids-miniprogram` 的 `main`。

## 来自哪里，怎样处理

原件在私有冻结归档保留，工作副本按目录提取、按功能拆分/合组、推断无Git阶段，随后脱敏并补齐工程运行条件。公开成果不是所有原仓的普通 Git merge，也不是全体原始文件的原样复制。早期搬迁日志不完整；现在补证不冒充当时封存。

| 来源编号 | 脱敏来源目录 | 关系 | 提交对应 |
| --- | --- | --- | --- |
| CK-SRC-001 | `backup` | inferred-page-families | 0 条历史对应；6 条阶段对应 |
| CK-SRC-002 | `chidren-edu-miniprogram` | source-tree-and-superseded-dirty-files-per-disposition | 9 条历史对应；0 条阶段对应 |
| CK-SRC-005 | `compass-kids-miniprogram` | inferred-no-git-snapshot | 0 条历史对应；1 条阶段对应 |
| CK-SRC-008 | `private-projects/chidren-edu-miniprogram` | reachable-history-and-recorded-disposition | 1 条历史对应；0 条阶段对应 |

每条来源在 lineage.json 内绑定后补捕获的源HEAD/refs与旧目录指纹、处理结论、exact_history_matches 和 stage_matches。历史对应按提交 trailer 与源仓可达性核验，可能是共享祖先，不证明独占来源或整个工作树被复制；阶段对应按已有 provenance/处置表推断并限定置信度。没有直接 trailer 对应时，不能自动判为未整理，也不补造逐文件或精确提交归因。当前工作区后期开发、文档与工程修复见时间线，不归因给较早原件。

## 项目内容与演进

早期应用骨架与课程测评/考试报告/积分订单/预约签到/媒体任务 → 2024树重组 → 2026认证、录音、课程状态、完成流程和界面修复 → 自包含及废除失效接口。

下方列出基线内的全部功能及收尾提交，能从提交行为了解项目内容；lineage.json 同时保存原提交/功能组/重建标签证据。

## 完成与版本先后

功能和自包含审计基线：`d390421a0d01296d0da282c4d34553a316f7ccff`。此前三个中间说明对象已在本轮按功能合并，不属于当前分支祖先，完整旧新映射见 lineage.json。本修订所属的单一文档提交是当前记录载体，其哈希通过 Git 取得，不在文件内预填包含自己的哈希。来源侧记录实际成果 HEAD、bundle及版本接续关系。

本批历史整理已完成，排除项有据；后续修订不意味着原批次从未完成。比较几份成果先看 record_family、revision、基线和祖先关系：后代可以继续修复，分叉可能互不包含，文件日期、目录版本号和提交数量不单独证明谁取代谁。历史再次改写必须另存旧新提交映射；prototype/superseded 候选只作为历史证据，不假定与本成果线性相接。

## 去向、保存范围与准确核验

目标云端：[https://github.com/fbrlkx5guIgZ/compass-kids-miniprogram](https://github.com/fbrlkx5guIgZ/compass-kids-miniprogram) 的 `main`；2026-12-09 核验 HEAD：`cd4d2e00beb7c612a6800400c2f86c8ec65407cd`。私有归档记录本地位置、成果 bundle、SHA-256 和核验时间；公开文档不存私有绝对路径。

原件私有保留；原始 bundle 保存源Git历史；成果仓库及成果 bundle 保存脱敏重建历史。bundle均不保证覆盖全部未提交/忽略文件、数据库或外部对象。副本是否独立备份、是否可跨机恢复另行核实。

拿到一份成果时，先对照记录族、来源编号及版本，再核验 content_baseline 与映射中的成果提交确实可达。源提交经过重建通常不再是成果的 Git 祖先，不能直接对源哈希做祖先测试便判为未合入。仅同名、代码相似或记录编号一致不能单独证明同一份成果；需要具体提交映射与来源版本证据共同支持。

## 完整性、使用边界与证据限制

功能历史覆盖和去向审计已完成；原始物理副本完整性是另一问题。后补的 refs/HEAD、目录指纹和状态计数不能保证合并当刻每个文件存在；HEAD不覆盖脏工作树/忽略文件，状态计数还包含后来增加的说明。不可读项不因功能覆盖通过而消失。无法证明的物理封存明确为未知，不重新冒充已验收。

原件可能含秘密，保持只读私有；本仓继续开发按正常项目文档进行，运行不得直接使用旧真实配置。已完成本地验证不等于已上线、已公开或已完成真实恢复。

## 基线提交的拓扑顺序

| 顺序 | 完整成果提交 | 功能或行为 |
| --- | --- | --- |
| 1 | `35c49422ad5815b31758bfb34eb15f0805539fe3` | feat(miniprogram): establish the original course application shell |
| 2 | `aceb14ad20cd90182cf69663e0de6f4d111547b1` | feat(miniprogram): add course navigation and level assessment |
| 3 | `3f8c863d371a1b2168bd5951561b105aa88ef1cd` | feat(miniprogram): add assessment sessions and reports |
| 4 | `c85b49e27ece278de62ff5284c1cfd4bd42d45a4` | feat(miniprogram): add points store and order history |
| 5 | `71b13e800878f5d820834c163417556134b9c089` | feat(miniprogram): add attendance and class reservations |
| 6 | `f62f6e4acf6e86c7068c1624ed2046fa9c3a108d` | feat(miniprogram): add media playback and community interactions |
| 7 | `fe829dab47d9a11476239410dd11d095eedd44a1` | feat(miniprogram): add daily tasks and account notices |
| 8 | `9b5cd9822eb232da7e3c7e826a6a41e070255d94` | refactor(miniprogram): reorganize learning pages and shared components |
| 9 | `97ccb7d8ec617b27af751fe83c3fb95a3a6d6e94` | chore: ignore private WeChat IDE settings |
| 10 | `6d2230afacb8d7f45ab55adbff18f99676625b5c` | chore: configure Compass Kids production project |
| 11 | `db6e8eb5c490b5bea99aaf99ab89ba11b161f23d` | fix: label remaining lessons as class hours |
| 12 | `cc173690bf2ce1464071b8e87050ac4765743770` | fix: stabilize lesson loading and course state |
| 13 | `f139f1940c63970f02e41fcf8657cd15b36b2bad` | fix: make recording and playback mutually exclusive |
| 14 | `722bae723f5f77420bf65c6009c79a668c8e66b5` | fix: complete authentication and password reset flow |
| 15 | `88d31f675a23ab92f4157f374fe11ec62fd5e834` | fix: correct profile and admin student actions |
| 16 | `18200334b91d73eab416b18eaabbfaaea942f8f6` | docs: add project workflow and change log |
| 17 | `b222b8afa5778a434cd47b978504192cfc85a23a` | docs: define versioning and release records |
| 18 | `983cc86aec8b90353fdc870d97386e0dca2fef26` | feat: consolidate sandbox UI reconstruction |
| 19 | `9070bfdd95799529ec1b8364d344ee310425975e` | fix: normalize auth token lifecycle |
| 20 | `b18b358c8dbd3ca8f6d54abf090bc1f80842d41a` | fix: persist registration auth token |
| 21 | `fce0c985b3e9c09625fc043a5932b69a1d57bd33` | refactor: remove legacy session storage |
| 22 | `f9cf4ef27ab3da8ebfd329bf462e05ec66ccd4f2` | fix: restore learning report data flow |
| 23 | `acf30d15495a39873bc23faffc88990f8a2cb8a1` | docs: document API testing and commit workflow |
| 24 | `b6bd45416d7981e95b08dd31aaa462a40ccd17ab` | refactor: centralize lesson progress state |
| 25 | `502aa8c2624c2878126dd3ffba6b197400e06bbf` | feat: separate checkpoint and course completion |
| 26 | `4d837a629b06b155bd3b0425b6acd4aa167042f0` | style: align lesson completion screens |
| 27 | `9582bdb5269d34f1e70772b97b4d767aab99d03b` | feat: add admin local reset reconciliation |
| 28 | `fd53afaa7c3502e23b6b3d7d5042fe74c6edccaf` | fix: reuse reset entry for admin maintenance |
| 29 | `6a9966a1778b5d6d4c06c55ddad03de9ca49c427` | fix: defer lesson calendar jump until mount |
| 30 | `c5396ca786816f0f67c0e5003e3cf64806e215ab` | fix: sanitize checkpoint route parameters |
| 31 | `1f1a8caca137c97a1757b3674a09a56294234a74` | fix: shorten admin modal labels |
| 32 | `d17ed9e4c4922b61619790e459a091dc18757f9a` | docs: define devtools evidence fallback |
| 33 | `f93c9863222a1ccd703801099a6b32b2929a6c99` | style: unify recording controls |
| 34 | `8dc751e6095fe37b1008693339baa2babb1e3caf` | fix: preserve next-part index on completion |
| 35 | `7af2c1b7049ffb46aa97f4dc3d8c76581d3cb907` | fix: separate half and full course completion |
| 36 | `b9c5381ea8d7df13a0e0d96da97523671fb356da` | fix: reconcile listening completion state |
| 37 | `d0bf0a4304566ec85a3ea3676ac572a62182dccd` | fix: fully disable unfinished reset |
| 38 | `da56acb3b69d66c46e5af2e8b8f72706498f3f30` | fix: switch halves after checkpoint completion |
| 39 | `b4a0cf385d0842dae48b8fe1f58b8af6ead13d51` | fix: persist half-course completion count |
| 40 | `1419897a6a909d8be65e89ddab01e0b614839098` | build(miniprogram): make public checkouts self-contained |
| 41 | `1562643bfa38e5df00144756c1354be47c5eae7a` | fix(miniprogram): stop calls to retired legacy endpoints |
| 42 | `85299a55b822ddce18d7942020fe57e0abf649bf` | docs(ops): define platform recovery procedure |
| 43 | `033c86965aea9ec07afea3cea6d027c039029f9a` | feat(ops): export and verify platform state |
| 44 | `f1cd168d6b94ee28927efd76403c1818fed37107` | fix(ops): verify backup checksum index |
| 45 | `d390421a0d01296d0da282c4d34553a316f7ccff` | feat(ops): restore platform snapshots in isolation |
