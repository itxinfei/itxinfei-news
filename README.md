<p align="center"><img src="docs/brand/banner.png" alt="心飞头条 · ITXINFEI HEADLINES" width="100%"/></p>

<h1 align="center">心飞头条</h1>

<p align="center">
  <b>微服务 + 大数据的资讯内容平台，读者 / 自媒体 / 管理三端一体</b><br/>
  10 个可启动服务 + 4 个公共模块 + 1 个 MyCat 中间件模块，5 个业务库；检索走 Elasticsearch，行为数据走 Kafka
</p>

<p align="center">
  <b>GitHub Pages</b>　
  <a href="https://itxinfei.github.io/itxinfei-news/"><b>🌐 官网</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-news/demo/admin/"><b>🖥 后台演示</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-news/demo/app/"><b>📱 读者端</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-news/demo/wemedia/"><b>✍️ 自媒体工作台</b></a>
</p>

<p align="center">
  <b>Cloudflare</b>　
  <a href="https://itxinfei-news.pages.dev/"><b>🌐 官网</b></a> ·
  <a href="https://itxinfei-news.pages.dev/demo/admin/"><b>🖥 后台演示</b></a> ·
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
  <img src="docs/badges/jdk.svg" alt="Java 25"/>
  <img src="docs/badges/spring-boot.svg" alt="Spring Boot 4.0.10"/>
  <img src="docs/badges/spring-cloud.svg" alt="Spring Cloud 2025.1.5"/>
  <img src="docs/badges/spring-cloud-alibaba.svg" alt="Spring Cloud Alibaba 2025.1.0.0"/>
  <img src="docs/badges/license.svg" alt="License Apache-2.0"/>
</p>

<p align="center"><b>简体中文</b> · <a href="README.en.md">English</a></p>

<p align="center"><sub>演示站为静态 mock 数据，不对接真实后端；入口访问码 <code>itxinfei</code>（Cloudflare 与 GitHub Pages 一致），演示账号 <code>admin / 123456</code> 已预填，各端登录页直接点「登录」即可。完整后端需按「快速开始」本地部署。GitHub Pages 为备用镜像。</sub></p>

---

## 一、这是什么

一套完整跑通的内容平台：用户端看新闻、自媒体后台写稿、管理端审核发频道。后端是 Spring Cloud 微服务，检索走 Elasticsearch，行为数据走 Kafka，库按业务拆成五个。

不是 demo。每个服务都能单独起，网关统一收口，端口分配、Nacos 配置集、分库规则都写在文档里。

## 60 秒看懂：痛点 → 系统怎么解

| 你关心的 | 心飞头条怎么解 |
| --- | --- |
| 读者、作者、管理员三类人需求不同 | 三端一体：读者看新闻、自媒体写稿、管理端审核发频道 |
| 行为日志量远大于文章，混库拖垮查询 | 按业务拆五库，Behavior 库单独扩容 |
| 热点文章按 ID 分片会压垮单库 | 自定义分片键，热点内容不集中在一个库 |
| 全文检索与行为分析要求高 | 检索走 Elasticsearch，行为数据走 Kafka |
| 服务多、配置乱 | 网关统一收口，Nacos 配置集与端口表齐全 |

## 二、三端

| 端 | 技术 | 干什么 |
|---|---|---|
| APP | uni-app 3 + Vue 3 + TS + Pinia + wot-design-uni | 看文章、搜内容、收藏关注、实名认证 |
| 自媒体（wemedia） | Vue 3 + Vite 8 + Element Plus | 写稿、发布、管评论、看数据 |
| 管理后台（admin） | Vue 3 + Vite 8 + Element Plus | 审内容、管用户、配频道、看大盘 |

三端共用一套视觉基线，主色 `#ED4040`，交互习惯对齐主流资讯产品——不是为了像谁，是因为用户看新闻的手势已经定型了，改反而增加成本。

## 三、后端

| 层 | 选型 |
|---|---|
| 框架 | Spring Boot 4.0.10 + Spring Cloud 2025.1.5 + Gateway + OpenFeign |
| 注册配置 | Nacos 3.3.0 |
| 消息 | Kafka 4.4.0 + Kafka Stream |
| 存储 | MySQL 8.4.13（MyCat 分库分表）+ MongoDB + HBase |
| 检索缓存 | Elasticsearch 9.5.7 + Redis |
| 其他 | FastDFS + ZooKeeper + Quartz，实名认证走 OCR + 人脸比对 |

服务拆分：

```
itxinfei-news-gateway   10000   统一入口
itxinfei-news-login     9001    登录注册
itxinfei-news-article   9003    文章
itxinfei-news-behavior  9004    行为采集
itxinfei-news-user      9005    用户
itxinfei-news-media     9006    自媒体
itxinfei-news-admin     9007    管理后台
itxinfei-news-crawler   9008    内容采集
itxinfei-news-images    9010    图片服务
itxinfei-news-migration 9012    数据迁移
itxinfei-news-mycat     8066    分库分表中间件
```

端口以 `itxinfei-news-common/src/main/resources/config/application.properties` 为准，README 里的数字只是方便你对照。

公共库 `itxinfei-news-common / itxinfei-news-utils / itxinfei-news-apis / itxinfei-news-model` 单独抽出来，是因为十个服务都要用同一套 DTO 和工具，复制粘贴迟早会分叉。

## 四、为什么拆五个库

```
AppInfo    用户、文章、评论
Behavior   点赞、转发、阅读等行为日志
WeMedia    自媒体图文、粉丝关系
Crawlers   采集内容
Admin      管理员与权限
```

行为日志写入量是文章表的几十倍，混在一起会把主业务的查询拖垮。拆开之后 Behavior 库单独扩容，其他库不受影响。热点文章的分片键是自定义的，不按文章 ID 直接取模——热点内容集中在一篇上，按 ID 分片会把压力全压到一个库。

## 关键数字

以下数字来自本 README 端口表与分库描述，可核对（结构统计，非压测数据）：

- **10** 个业务/中间件服务（网关、登录、文章、行为、用户、自媒体、管理、采集、图片、迁移）
- **5** 个业务库（AppInfo / Behavior / WeMedia / Crawlers / Admin）
- 网关端口 **10000**，业务服务端口 **9001–9012**，MyCat 分库分表端口 **8066**
- 环境：**JDK 25 / Maven 3.9+ / Node 24.16.0**

## 五、跑起来

```bash
# 依赖：Nacos 单机、MySQL、Redis、Kafka、ZooKeeper、ES、FastDFS
# 先在 Nacos 建 itxinfei-news 命名空间

mysql -u root -p < itxinfei-news.sql

mvn -U clean compile
mvn -pl itxinfei-news-gateway spring-boot:run    # :10000
mvn -pl itxinfei-news-login   spring-boot:run    # :9001
mvn -pl itxinfei-news-article spring-boot:run    # :9003

cd itxinfei-news-web/itxinfei-news-app     && npm install && npm run dev:h5   # APP H5
cd itxinfei-news-web/itxinfei-news-wemedia && npm install && npm run dev      # :8081
cd itxinfei-news-web/itxinfei-news-admin   && npm install && npm run dev      # :8082
```

中间件不少，一次全起对机器有要求。只想看前端效果的话，APP 端 H5 模式可以单独跑。

环境要求：JDK 25、Maven 3.9+、Node 24.16.0（见 `.nvmrc`）。端口表、Nacos 配置集和常见坑见[环境搭建与启动指南](docs/环境搭建与启动指南.md)。

## 六、截图

三张功能截图原来挂在阿里云 OSS 的临时签名地址上，`Expires` 是 2026-05-16，到期即失效，现在打开只会看到裂图。已经把它们从 README 里摘掉，免得一直占着位置。

重新截图后放到 `docs/images/screenshots/`，按这三个文件名引用：

| 文件 | 内容 |
|---|---|
| `app.png` | 用户端（APP H5 或真机） |
| `wemedia.png` | 自媒体后台 |
| `admin.png` | 管理后台 |

图片进仓库，别再引外部临时地址——签名一过期，README 就是空白，这种事发生过一次就够了。

## 七、文档

先读 [文档中心](docs/README.md)，再按顺序：

| 序 | 文档 | 用途 |
|---|---|---|
| 1 | [后端工程说明](MYREADME.md) | 子工程职责 |
| 2 | [环境搭建与启动指南](docs/环境搭建与启动指南.md) | 依赖、端口、Nacos、自检 |
| 3 | [需求文档](docs/需求文档.md) | 三端功能基线与里程碑 |
| 4 | [架构设计说明书](docs/架构设计说明书.md) | 分层、调用链、数据架构 |
| 5 | [接口清单](docs/接口清单.md) | HTTP 接口汇总 |
| 6 | [数据库规范设计说明书](docs/心飞头条-数据库规范设计说明书.md) | 表设计与分片 |
| 7 | [部署运维手册](docs/部署运维手册.md) | 打包发布排障 |
| 8 | [开发规范](docs/开发规范.md) | 编码、分支、提交 |
| 9 | [变更日志](CHANGELOG.md) | 版本记录 |

## 界面截图

> 以下为仓库自带在线演示站（`docs/demo/`，静态演示数据，不对接真实后端）的真实运行截图，2026-12-15 用 Chrome 实拍，未做修饰。

<div align="center">
<img src="docs/screenshots/demo-admin-01.png" alt="管理后台 · 工作台" width="100%">
</div>

<p align="center"><sub>管理后台 · 工作台</sub></p>

<div align="center">
<img src="docs/screenshots/demo-admin-02.png" alt="管理后台 · 内容审核" width="100%">
</div>

<p align="center"><sub>管理后台 · 内容审核</sub></p>

<div align="center">
<img src="docs/screenshots/demo-admin-03.png" alt="管理后台 · 栏目管理" width="100%">
</div>

<p align="center"><sub>管理后台 · 栏目管理</sub></p>

<div align="center">
<img src="docs/screenshots/demo-admin-04.png" alt="管理后台 · 数据看板" width="100%">
</div>

<p align="center"><sub>管理后台 · 数据看板</sub></p>

## 边界与限制

- 三张功能截图原挂阿里云 OSS 临时签名地址，已到期失效，现从 README 摘除，故未收录真实 UI 截图。
- 未附压测报告与性能数字；上文数字是结构与端口统计，不是性能数据。
- 依赖 Nacos、MySQL、Redis、Kafka、ZooKeeper、ES、FastDFS 等多个中间件，完整启动对机器有要求；前端 APP H5 可单独跑看效果。
- 项目用于学习与二次开发参考，生产部署前需自行完成安全审计。

## 八、许可

Apache-2.0，见 [LICENSE](LICENSE)。

## 联系

技术问题、bug 反馈、合作与闭源商用授权，都可以直接找我：

- 邮箱：[itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ：747011882 · QQ 群：[661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- 微信公众号：心飞为你飞 · 扫码关注
  <img src="docs/心飞为你飞.jpg" alt="心飞为你飞 公众号二维码" width="160">
- Gitee：[gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub：[github.com/itxinfei](https://github.com/itxinfei)

## 商业交付方案

本仓源码以 Apache-2.0 协议开源，可自由修改与商用，不收授权费。若需要在此基础上部署上线、按你的业务改造，或由我方承担交付，请先看方案：

- [在线查看方案](docs/paid/商业交付方案-news.md)　|　[下载 Word 版](docs/paid/商业交付方案-news.docx)
- 咨询与报价：itxinfei@gmail.com
