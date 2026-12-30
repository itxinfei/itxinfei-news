<p align="center"><img src="docs/brand/banner.png" alt="心飞头条 · ITXINFEI HEADLINES" width="100%"/></p>

<h1 align="center">心飞头条 · itxinfei-news</h1>

<p align="center">
  <b>微服务 + 大数据的资讯内容平台：读者 / 自媒体 / 管理三端一体</b><br/>
  Spring Boot 4.0.10 · JDK 25 · Spring Cloud Alibaba（Nacos）· Elasticsearch · Kafka · Vue 3 / UniApp · Apache-2.0
</p>

<p align="center">
  <b>GitHub Pages</b>　
  <a href="https://itxinfei-news.pages.dev/"><b>🌐 官网</b></a> ·
  <a href="https://itxinfei-news.pages.dev/demo/admin/"><b>🖥️ 运营后台</b></a> ·
  <a href="https://itxinfei-news.pages.dev/demo/app/"><b>📱 读者端</b></a> ·
  <a href="https://itxinfei-news.pages.dev/demo/wemedia/"><b>✍️ 自媒体工作台</b></a>
</p>

<p align="center">
  <b>Cloudflare Pages</b>　
  <a href="https://itxinfei-news.pages.dev/"><b>🌐 官网</b></a> ·
  <a href="https://itxinfei-news.pages.dev/demo/admin/"><b>🖥️ 运营后台</b></a> ·
  <a href="https://itxinfei-news.pages.dev/demo/app/"><b>📱 读者端</b></a> ·
  <a href="https://itxinfei-news.pages.dev/demo/wemedia/"><b>✍️ 自媒体工作台</b></a>
</p>

<p align="center">
  <a href="https://gitee.com/itxinfei/itxinfei-news" target="_blank">Gitee</a> ·
  <a href="https://github.com/itxinfei/itxinfei-news" target="_blank">GitHub</a> ·
  <a href="https://gitee.com/itxinfei/itxinfei-news/releases">版本发布</a>
</p>

<p align="center">
  <a href="https://gitee.com/itxinfei/itxinfei-news/stargazers"><img src="https://gitee.com/itxinfei/itxinfei-news/badge/star.svg?theme=gvp" alt="star"></a>
  <a href="https://gitee.com/itxinfei/itxinfei-news/members"><img src="https://gitee.com/itxinfei/itxinfei-news/badge/fork.svg?theme=gvp" alt="fork"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Spring%20Boot-4.0.10-6DB33F.svg?logo=springboot&logoColor=white" alt="Spring Boot 4.0.10"/>
  <img src="https://img.shields.io/badge/JDK-25-orange.svg?logo=openjdk&logoColor=white" alt="JDK 25"/>
  <img src="https://img.shields.io/badge/Vue-3.5.46-42B883.svg?logo=vuedotjs&logoColor=white" alt="Vue 3.5.46"/>
  <img src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" alt="License Apache-2.0"/>
</p>

<p align="center"><b>简体中文</b> · <a href="README.en.md">English</a></p>

<p align="center"><sub>在线演示为静态页面 mock，仅展示界面与交互，不连接真实微服务与大数据组件；入口访问码 <code>itxinfei</code>，演示账号 <code>admin / 123456</code> 已预填，各端登录页直接点「登录」即可。完整后端需按「快速启动」本地部署。GitHub Pages 为备用镜像。</sub></p>

---

> **⚠️ 先说清楚：克隆下来跑不起来是正常的**
>
> 本仓库只开放源码，不含建库脚本。数据库表结构与初始化数据随商业授权 / 私有化部署交付，克隆后启动连不上数据源属于预期现象，不是文件漏传。
>
> - **只想知道长什么样** → 点上面的演示地址，静态 mock 数据，不用装任何东西。
> - **要能真跑起来** → 拿预置虚拟机镜像（数据库、缓存、注册中心、消息队列全部配好，导入即用），或走私有化交付同时获取建库脚本。
> - **只想读代码、看架构** → 完全不受影响。
>
> 联系方式见文末。

## 60 秒看懂

心飞头条（itxinfei-news）是一个**微服务 + 大数据方向的资讯内容平台教学与交付骨架**，覆盖读者浏览、自媒体写稿、管理审核发频道三条主线。后端按领域拆分为 15 个 Maven 模块，网关统一收口，注册配置使用 Nacos，检索走 Elasticsearch，用户行为数据走 Kafka，并保留 MyCat 分库中间件模块；前端同时包含 Vue 3 / UniApp 新工程与 Vue 2 / Weex 旧工程。

| 维度 | 说明 |
| --- | --- |
| 定位 | 资讯内容平台（读者 / 自媒体 / 管理三端），适合学习微服务、检索与行为数据链路 |
| 后端 | Spring Boot 4.0.10 + JDK 25 + Spring Cloud Alibaba（Nacos）+ Spring Cloud Gateway，15 个 Maven 模块 |
| 数据与中间件 | MySQL 多业务库、Elasticsearch 检索、Kafka 行为数据、MyCat 分库模块（版本以各模块 pom 为准） |
| 前端 | `itxinfei-news-web`（admin / wemedia 为 Vue 3 + Vite，app 为 UniApp）；旧门户 `itxinfei-news-portal` 已移除 |
| 开源 | Apache-2.0，可自由使用、修改与商用 |

> 本仓为教学 / 演示型微服务骨架，组件与服务数量较多，本地全量启动资源开销大；生产使用前需完成部署编排、配置替换、安全加固与高可用设计，详见「边界与限制」。

## 三条主线

1. **读者内容主线**：文章与频道（article）、检索（Elasticsearch）、读者端 App（UniApp）、媒体与图片（media / images），支撑浏览、搜索与内容展示。
2. **自媒体创作主线**：自媒体工作台（wemedia，Vue 3 + Vite 新前端），支持写稿、图片素材与提交审核，对应媒体、图片与文章服务。
3. **平台管理与数据主线**：运营后台（admin）、用户与登录（user / login）、行为数据采集（behavior + Kafka）、爬虫（crawler）、数据迁移（migration）、网关（gateway）与 MyCat 分库（mycat），由 Nacos 统一注册配置。

## 关键数字

以下为对当前工作区的结构统计（非压测数据；2026-12-23 复核订正，此前统计日期 2026-12-19）：

- **后端结构**：根 POM 聚合 **15 个 Maven 模块**（common、utils、apis、model、article、behavior、user、login、media、admin、crawler、images、migration、gateway、mycat）；**543 个 Java 文件**（不含 `target/`）、**10 个后端 Spring 启动类**（admin、article、behavior、crawler、gateway、images、login、media、migration、user；除网关 `MyGateway` 外多为 `*JarApplication`）、**27 个 Controller**。
- **网关端口**：`itxinfei-news-gateway` 配置 `server.port=10000`，应用名 `itxinfei-news-gateway`，active profile 为 `dev`，使用 Spring Cloud Gateway（WebFlux）并开启服务发现路由；其余服务端口由 Nacos 配置下发，以实际启动日志为准。
- **前端工程（3 个 package.json，全部在 `itxinfei-news-web/`）**：
  - `itxinfei-news-admin`（Vue **3.5.46** + Element Plus **2.14.9** + Pinia **4.1.0** + vue-router **5.6.0** + axios，`npm run dev`，Node **24.16.0**）、`itxinfei-news-wemedia`（Vue 3.5.46 + Element Plus + ECharts **6.1.0** + Pinia，`npm run dev`，Node 24.16.0）、`itxinfei-news-app`（**UniApp** Vue 3.4.21 + Pinia，`npm run dev:h5` / `build:h5`，Node 24.16.0）。
  - 旧门户 `itxinfei-news-portal/`（Vue 2 / Weex）已于 2026-12-23 从仓库移除，功能由上述三端承接。
- **数据脚本**：随仓 SQL 含主脚本 `itxinfei_news.sql`（约 **117** 张表、**49** 条 INSERT）与 `bak.sql` 备份（约 **393** 张表、**71** 条 INSERT，可能为全量 / 分库导出，导入前需核对）。
- **演示与素材**：`docs/demo/` 含 **admin / app / wemedia** 三端静态演示（另有 assets 资源目录），`docs/screenshots/` 附 **4 张**截图，`docs/paid/` 附商业交付方案，`docs/brand/banner.png` 为项目 Banner，`docs/badges/` 含本地徽章 SVG。
- **编译验证**：2026-12-19 在本机 JDK 25 环境执行 `mvn -DskipTests compile` **EXIT=0**（15 个模块全量编译通过）。
- **许可**：Apache-2.0（见 [LICENSE](LICENSE)）。

## 为什么选它

- **微服务 + 大数据链路完整**：覆盖网关、注册配置、文章、用户、媒体、行为、爬虫、迁移与分库等模块，可作为资讯类微服务架构的学习与二次开发骨架。
- **三端产品形态齐全**：运营后台、读者端、自媒体工作台均有静态演示，便于对外展示与需求沟通。
- **前端技术栈现代与遗留并存**：新主线采用 Vue 3 + Vite + Element Plus + Pinia 与 UniApp，旧 Vue 2 / Weex 工程保留可追溯，迁移路径清晰。
- **基础设施贴近主流**：Nacos 注册配置、Spring Cloud Gateway、Elasticsearch 检索、Kafka 行为消息、MyCat 分库等组件组合，覆盖常见内容平台后端能力。
- **可商用开源**：Apache-2.0 协议允许自由使用、修改与商用；定制开发、部署实施与整体交付见「开源版与商业交付」。

## 界面预览

仓库自带截图位于 [docs/screenshots/](docs/screenshots/)（共 4 张，文件名以仓库实际文件为准），覆盖运营后台、读者端与自媒体工作台等界面。

在线静态演示（访问码 `itxinfei`，`admin / 123456`）：

- [运营后台（GitHub Pages）](https://itxinfei-news.pages.dev/demo/admin/) · [Cloudflare 镜像](https://itxinfei-news.pages.dev/demo/admin/)
- [读者端（GitHub Pages）](https://itxinfei-news.pages.dev/demo/app/) · [Cloudflare 镜像](https://itxinfei-news.pages.dev/demo/app/)
- [自媒体工作台（GitHub Pages）](https://itxinfei-news.pages.dev/demo/wemedia/) · [Cloudflare 镜像](https://itxinfei-news.pages.dev/demo/wemedia/)

> 在线演示为静态 mock，不连接真实微服务与大数据组件；完整功能以本地启动的前后端为准。

## 系统架构

后端按领域拆分为 15 个 Maven 模块，前端分新（Vue 3 / UniApp）旧（Vue 2 / Weex）两套工程，演示站为纯静态页面。

```text
itxinfei-news/
├── pom.xml                         根 POM（Spring Boot 4.0.10 / JDK 25）
├── itxinfei-news-common/           公共模块
├── itxinfei-news-utils/           工具模块
├── itxinfei-news-apis/            对外 API / 接口定义
├── itxinfei-news-model/           数据模型
├── itxinfei-news-article/         文章服务
├── itxinfei-news-behavior/        用户行为服务（Kafka）
├── itxinfei-news-user/             用户服务
├── itxinfei-news-login/            登录认证服务
├── itxinfei-news-media/            媒体服务
├── itxinfei-news-images/          图片服务
├── itxinfei-news-admin/           运营后台后端
├── itxinfei-news-crawler/         爬虫服务
├── itxinfei-news-migration/       数据迁移服务
├── itxinfei-news-gateway/         API 网关（端口 10000）
├── itxinfei-news-mycat/           MyCat 分库中间件模块
├── itxinfei-news-web/             新前端：admin / wemedia（Vue3+Vite）、app（UniApp）
├── deploy/                        部署相关文件
├── docs/                          演示站、截图、商业方案、徽章与品牌素材
└── tools/                         辅助工具
```

- **请求链路**：客户端请求经 `itxinfei-news-gateway`（10000）统一入口，由 Nacos 服务发现路由到 article、user、media、admin 等领域服务；服务间通过 Spring Cloud 体系协作。
- **数据与消息**：MySQL 承载业务数据（项目文档称按业务拆分为多个库），Elasticsearch 支撑文章检索，Kafka 承载用户行为数据，MyCat 模块用于分库分表中间件相关能力；具体依赖版本与连接配置以各模块 `pom.xml`、`application*.yml` / `bootstrap*.yml` 与 `deploy/` 为准。
- **配置中心提示**：网关 `application.yml` 默认连接内网 Nacos `192.168.20.88:8848`（namespace `itxinfei-news`、group `DEFAULT_GROUP`），并带有开发示例账号密码；本地 / 生产部署必须替换为自有 Nacos 地址与凭据，使用配置加密与最小权限，勿在公开仓库保留真实密钥。
- **演示部署**：`docs/demo/` 为纯静态站，由 `.github/workflows/deploy-cf-pages.yml` 部署到 GitHub Pages / Cloudflare Pages。

## 技术栈

| 类别 | 选型（以根 POM 与各模块 pom.xml 实际声明为准） |
| --- | --- |
| 后端框架 | Spring Boot **4.0.10**、JDK **25** |
| 微服务 | Spring Cloud / Spring Cloud Alibaba（Nacos 注册与配置）、Spring Cloud Gateway（WebFlux） |
| 数据存储 | MySQL（多业务库）、Elasticsearch（检索）、MyCat（分库模块） |
| 消息与行为 | Kafka（用户行为数据，具体版本以 pom 为准） |
| 持久层 | MyBatis 体系（具体实现以各模块 pom 与 Mapper 为准） |
| 新前端 | Vue **3.5.46**、Vite、Element Plus **2.14.9**、Pinia **4.1.0**、vue-router **5.6.0**、ECharts **6.1.0**、axios **1.7.7** |
| 移动前端 | UniApp（Vue 3.4.21 + Pinia，`dev:h5` / `build:h5`） |
| 旧前端（遗留） | Vue **2.6**、element-ui **2.4**、ECharts 4、webpack、Weex；Node **14.21.3** |
| 运行时 | 新前端 Node **24.16.0**（`.nvmrc`）；旧 portal Node **14.21.3**（遗留例外） |
| 演示与部署 | 静态 mock 演示站、GitHub Pages + Cloudflare Pages |

> 说明：Elasticsearch、Kafka、MyCat 等组件的具体版本与启用方式以各模块依赖和配置为准；本 README 的结构数字为 2026-12-19 工作区实测，版本号若与 pom 不一致以 pom 为准。

## 快速启动

### 1. 准备基础设施

按各服务配置准备 MySQL（多业务库）、Nacos、Elasticsearch、Kafka，以及按需的 MyCat 等组件；首次启动前导入随仓 SQL（主脚本 `itxinfei_news.sql` 与 `bak.sql` 备份，导入前核对库名、字符集与重复执行风险）。

### 2. 编译后端（JDK 25、Maven 3.9+）

```bash
mvn -f pom.xml -DskipTests compile
```

2026-12-19 本机 JDK 25 环境全量编译 **EXIT=0**。随后按「基础设施 → Nacos → 网关 → 各业务服务」的顺序启动各模块的 `*JarApplication` / `*Application` 启动类；网关默认端口 **10000**，其余服务端口与配置以 Nacos 下发和启动日志为准。

### 3. 启动新前端（Node 24.16.0）

```bash
# 运营后台
cd itxinfei-news-web/itxinfei-news-admin
npm install
npm run dev

# 自媒体工作台
cd ../itxinfei-news-wemedia
npm install
npm run dev

# 读者端（UniApp H5）
cd ../itxinfei-news-app
npm install
npm run dev:h5
```

### 4. 旧门户已移除

旧门户 `itxinfei-news-portal/`（portal-admin / portal-wemedia / portal-app，Vue 2 + webpack / Weex）功能已由 `itxinfei-news-web` 三端承接，自 2026-12-23 起从仓库移除；如需查阅历史实现可用 `git log -- itxinfei-news-portal`。

### 5. 访问在线演示（无需本地环境）

打开 [GitHub Pages 演示站](https://itxinfei-news.pages.dev/) 或 [Cloudflare 镜像](https://itxinfei-news.pages.dev/)，输入访问码 `itxinfei`，使用 `admin / 123456` 查看三端静态演示；在线页面不连接真实微服务。

## 文档与资源

- [项目官网（GitHub Pages）](https://itxinfei-news.pages.dev/) · [Cloudflare 镜像](https://itxinfei-news.pages.dev/)
- [docs/demo/](docs/demo/)：admin / app / wemedia 三端静态演示站源码。
- [docs/screenshots/](docs/screenshots/)：界面截图；[docs/paid/](docs/paid/)：商业交付说明；[docs/badges/](docs/badges/)：本地徽章。
- [DESIGN.md](DESIGN.md)：设计说明；[README.en.md](README.en.md)：English README；[CHANGELOG.md](CHANGELOG.md)：版本变更。
- 仓库：[Gitee](https://gitee.com/itxinfei/itxinfei-news) · [GitHub](https://github.com/itxinfei/itxinfei-news) · [Releases](https://gitee.com/itxinfei/itxinfei-news/releases)。

- [部署运维手册.md](docs/部署运维手册.md)
- [接口清单.md](docs/接口清单.md)
- [中间件部署方案.md](docs/中间件部署方案.md)

## 上游来源与归属

本项目并非从零原创，包含源自以下公开项目的代码或设计元素（上游名称依据本地提交记录、包结构与代码特征核对）：

- **黑马头条（传智 / 黑马课程体系项目）**：二次开发。该部分原始著作权归原作者所有，许可以其上游发布时附带的许可证为准（原始许可尚待核实，需人工确认后方可再许可）。

本仓 LICENSE 仅覆盖我方改写与新增的部分，不构成对上游代码的再许可。如需将上游部分用于闭源商用，请自行联系原作者取得授权；来源说明另见根目录 NOTICE。

## 边界与限制

- **教学 / 演示型微服务骨架**：本仓用于学习与二次开发，服务与中间件数量多（Nacos、Elasticsearch、Kafka、MyCat、MySQL 等），本地全量启动资源开销大，不承诺开箱即用于生产资讯平台。
- **配置含开发示例凭据**：网关配置默认连接内网 Nacos `192.168.20.88:8848` 并带有示例账号密码，仅用于开发 / 演示；生产必须替换为自有地址、使用配置加密与最小权限账号，避免真实密钥入库。
- **SQL 脚本需核对**：`itxinfei_news.sql` 与 `bak.sql` 的表 / 数据量差异较大，`bak.sql` 可能是全量备份或分库导出；导入前务必核对目标库、字符集、外键与重复执行风险，勿直接在生产库执行。
- **大数据组件版本以 pom 为准**：Elasticsearch、Kafka、MyCat 等组件的具体版本、启用方式与连接配置以各模块 `pom.xml`、配置文件与 `deploy/` 目录为准；本 README 的结构数字为 2026-12-19 工作区实测。
- **演示站为静态 mock**：`docs/demo/` 三端仅展示界面与交互，不连接真实微服务、不写入数据库；资讯内容为教学演示数据，不构成真实新闻来源，也不代表具备新闻采编 / 发布资质。
- **无 SLA 承诺**：项目按 Apache-2.0 协议「原样」提供，不附带可用性、性能或兼容性保证；正式商用与交付请通过商业支持渠道确认。

## 开源版与商业交付

- 本仓源码以 **Apache-2.0** 协议开源（见 [LICENSE](LICENSE)），可自由使用、修改与商用。
- 若需要在开源版基础上提供**资讯平台定制、微服务与大数据组件部署、前端开发、数据迁移或整体交付**，可参考商业交付方案：
  - [在线查看方案](docs/paid/商业交付方案-news.md)　·　[下载 Word 版](docs/paid/商业交付方案-news.docx)
  - 咨询与报价：[itxinfei@gmail.com](mailto:itxinfei@gmail.com)

## 授权与联系

- 开源协议：[Apache-2.0](LICENSE)。
- 作者：心飞为你飞（itxinfei）。
- 邮箱：[itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- Gitee：[gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub：[github.com/itxinfei](https://github.com/itxinfei)
- 微信公众号「心飞为你飞」，扫码关注：

<p align="center">
  <img src="docs/心飞为你飞.jpg" alt="心飞为你飞 公众号二维码" width="160">
</p>

## 常见问题（FAQ）

**1. 服务很多，应该按什么顺序启动？**
先启动 MySQL、Nacos、Elasticsearch、Kafka 等基础设施并导入 SQL，再启动网关 `itxinfei-news-gateway`（端口 10000）与各业务服务（article、user、media、admin 等）；具体端口以 Nacos 配置和启动日志为准。

**2. 启动报 Nacos 连接失败或鉴权失败？**
网关默认指向 `192.168.20.88:8848`（namespace `itxinfei-news`），请确认网络可达，或改为自建 Nacos 地址并核对 namespace、group、账号密码；生产环境应使用加密配置与最小权限凭据。

**3. 旧门户 itxinfei-news-portal 为什么移除了？**
旧门户为 Vue 2 + webpack / Weex 工程，功能已由 `itxinfei-news-web`（Vue 3 + Vite / UniApp）三端承接，2026-12-23 从仓库移除；如需历史实现见 `git log -- itxinfei-news-portal`。

**4. 读者端 App 如何启动？**
`itxinfei-news-web/itxinfei-news-app` 为 UniApp 工程，使用 `npm run dev:h5` 启动 H5 开发服务器，`npm run build:h5` 构建 H5 产物；其他端（App / 小程序）需按 UniApp 官方方式在 HBuilderX 或对应 CLI 中构建。

**5. SQL 脚本应该导入哪个？**
优先核对并导入主脚本 `itxinfei_news.sql`；`bak.sql` 表与数据量更大，可能是备份或分库导出，导入前确认目标库与重复执行风险，避免覆盖已有数据。

**6. 在线演示怎么进？**
访问 [GitHub Pages](https://itxinfei-news.pages.dev/) 或 [Cloudflare 镜像](https://itxinfei-news.pages.dev/)，输入访问码 `itxinfei`，使用 `admin / 123456` 查看三端静态演示；在线页面不连接真实后端。

**7. 如何编译验证后端？**
在仓库根目录执行 `mvn -DskipTests compile`，2026-12-19 本机 JDK 25 环境验证 EXIT=0；该结果仅代表本地编译通过。

**8. 为什么包含 MyCat、Elasticsearch、Kafka？**
它们分别对应分库分表中间件、全文检索与用户行为消息等教学场景；可按实际需要按需启动，不要求本地一次性拉起全部组件。

## 参与贡献

欢迎提交 Issue 与 Pull Request。提交前请阅读：

- [CONTRIBUTING.md](CONTRIBUTING.md)：贡献流程与提交规范；
- [SECURITY.md](SECURITY.md)：安全问题披露方式；
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)：社区行为约定；
- [CHANGELOG.md](CHANGELOG.md)：版本变更记录；
- [AGENTS.md](AGENTS.md)：仓库结构与协作约定。

所有仓库主分支统一为 `master`；提交邮箱使用 `itxinfei@gmail.com`。提交前请确保后端 `mvn -DskipTests compile` 通过、前端 `npm run build` 成功，并避免提交 `target/`、`node_modules/`、`dist/` 等构建产物。