<p align="center"><img src="docs/brand/banner.png" alt="ITXINFEI Headlines · microservices + big-data content platform" width="100%"/></p>

<h1 align="center">ITXINFEI Headlines</h1>

<p align="center">
  <b>A microservices + big-data content platform with three clients: reader app, self-media console and admin console</b><br/>
  10 runnable services + 4 shared modules + 1 MyCat middleware module, 5 business databases; Elasticsearch for search and Kafka for behaviour events
</p>

<p align="center">
  <b>GitHub Pages</b>　
  <a href="https://itxinfei.github.io/itxinfei-news/"><b>🌐 Website</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-news/demo/admin/"><b>🖥 Admin Demo</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-news/demo/app/"><b>📱 Reader App</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-news/demo/wemedia/"><b>✍️ Wemedia Console</b></a>
</p>

<p align="center">
  <b>Cloudflare</b>　
  <a href="https://itxinfei-news.pages.dev/"><b>🌐 Website</b></a> ·
  <a href="https://itxinfei-news.pages.dev/demo/admin/"><b>🖥 Admin Demo</b></a> ·
  <a href="https://itxinfei-news.pages.dev/demo/app/"><b>📱 Reader App</b></a> ·
  <a href="https://itxinfei-news.pages.dev/demo/wemedia/"><b>✍️ Wemedia Console</b></a>
</p>

<p align="center">
  <a href="https://gitee.com/itxinfei/itxinfei-news" target="_blank">Gitee</a> ·
  <a href="https://github.com/itxinfei/itxinfei-news" target="_blank">GitHub</a> ·
  <a href="https://gitee.com/itxinfei/itxinfei-news/releases">Releases</a>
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

<p align="center"><a href="README.md">简体中文</a> · <b>English</b></p>

<p align="center"><sub>Demo sites use static mock data and do not connect to a real backend. Entry access code is <code>itxinfei</code> (same on Cloudflare and GitHub Pages); the demo account <code>admin / 123456</code> is prefilled on every client login page — just click Sign in. Deploy the full backend locally following Quick start. GitHub Pages is the backup mirror.</sub></p>

---

## What is it

A complete, runnable content platform: readers consume news in the app, writers publish from the self-media console, and editors review content and configure channels in the admin console. The backend is Spring Cloud microservices, search runs on Elasticsearch, behaviour data flows through Kafka, and the database is split into five by business domain.

This is not a demo: every service starts on its own, the gateway is the only entry point, and port allocation, Nacos configuration sets and sharding rules are all documented.

## 60 seconds: pain points → how it is solved

| What you care about | How ITXINFEI Headlines solves it |
| --- | --- |
| Readers, authors and admins need different experiences | Three clients in one platform: reader app, self-media console, admin console |
| Behaviour logs are far larger than articles and mix in one DB | Five business databases; the Behaviour database scales independently |
| Hot articles sharded by ID would overload one database | Custom sharding key so hot content does not concentrate on a single shard |
| Full-text search and behaviour analytics are demanding | Elasticsearch for search, Kafka for behaviour events |
| Many services and messy configuration | Gateway as the single entry; Nacos config sets and a port table are provided |

## Three clients

| Client | Tech | Responsibility |
| --- | --- | --- |
| App | uni-app 3 + Vue 3 + TS + Pinia + wot-design-uni | Read articles, search, favourites and follows, identity verification |
| Self-media (`wemedia`) | Vue 3 + Vite 8 + Element Plus | Write, publish, moderate comments, view statistics |
| Admin (`admin`) | Vue 3 + Vite 8 + Element Plus | Review content, manage users, configure channels, dashboards |

The three clients share one visual baseline with primary colour `#ED4040`, aligned with mainstream news products.

## Backend

| Layer | Choice |
| --- | --- |
| Framework | Spring Boot 4.0.10 + Spring Cloud 2025.1.5 + Gateway + OpenFeign |
| Registry / config | Nacos 3.3.x |
| Messaging | Kafka 4.4.0 + Kafka Streams |
| Storage | MySQL 8.4.13 (MyCat sharding) + MongoDB + HBase |
| Search / cache | Elasticsearch 9.5.7 + Redis |
| Other | FastDFS + ZooKeeper + Quartz; identity verification via OCR and face comparison |

Services:

```text
itxinfei-news-gateway   10000   single entry
itxinfei-news-login     9001    login / registration
itxinfei-news-article   9003    articles
itxinfei-news-behavior  9004    behaviour collection
itxinfei-news-user      9005    users
itxinfei-news-media     9006    self-media
itxinfei-news-admin     9007    admin console
itxinfei-news-crawler   9008    content crawling
itxinfei-news-images    9010    image service
itxinfei-news-migration 9012    data migration
itxinfei-news-mycat     8066    sharding middleware
```

Ports are authoritative in `itxinfei-news-common/src/main/resources/config/application.properties`; the numbers above are for quick orientation.

The shared libraries `itxinfei-news-common / itxinfei-news-utils / itxinfei-news-apis / itxinfei-news-model` are extracted because all ten services reuse the same DTOs and utilities.

## Why five databases

```text
AppInfo    users, articles, comments
Behavior   likes, forwards, reads and other behaviour logs
WeMedia    self-media articles, fan relationships
Crawlers   crawled content
Admin      administrators and permissions
```

Behaviour writes are dozens of times the article volume; mixing them into the main business database would slow queries down. The Behaviour database scales independently, and the other databases are unaffected. The sharding key for hot articles is custom rather than a plain article-ID modulo, so a single hot article cannot concentrate pressure on one shard.

## Key numbers

Structure statistics from the repository (not benchmark data):

- **10** runnable business / middleware services (gateway, login, article, behavior, user, media, admin, crawler, images, migration)
- **4** shared modules + **1** MyCat module; **15** Maven modules in total
- **5** business databases (AppInfo / Behavior / WeMedia / Crawlers / Admin)
- Gateway port **10000**, business services **9001–9012**, MyCat **8066**
- Code size (excluding `target/archive/node_modules`): **557** Java files, **27** controllers, **41** mappers, **118** tables, **173** vue/tsx files, **67** `@Test` methods
- Environment: **JDK 25 / Maven 3.9+ / Node 24.16.0**

## Quick start

```bash
# Dependencies: standalone Nacos, MySQL, Redis, Kafka, ZooKeeper, ES, FastDFS
# Create the itxinfei-news namespace in Nacos first

mysql -u root -p < itxinfei-news.sql

mvn -U clean compile
mvn -pl itxinfei-news-gateway spring-boot:run    # :10000
mvn -pl itxinfei-news-login   spring-boot:run    # :9001
mvn -pl itxinfei-news-article spring-boot:run    # :9003

cd itxinfei-news-web/itxinfei-news-app     && npm install && npm run dev:h5   # App H5
cd itxinfei-news-web/itxinfei-news-wemedia && npm install && npm run dev      # :8081
cd itxinfei-news-web/itxinfei-news-admin   && npm install && npm run dev      # :8082
```

Many middleware components are required; starting everything at once is demanding. To preview the frontend only, the App H5 mode can run standalone.

Requirements: JDK 25, Maven 3.9+, Node 24.16.0 (see `.nvmrc`). Ports, Nacos config sets and common pitfalls are documented in [环境搭建与启动指南](docs/环境搭建与启动指南.md).

## Screenshots

> Real screenshots of the bundled online demo (`docs/demo/`, static mock data, no real backend), captured with Chrome on 2026-12-15, unretouched.

<div align="center">
<img src="docs/screenshots/demo-admin-01.png" alt="Admin console · Dashboard" width="100%">
</div>

<p align="center"><sub>Admin console · Dashboard</sub></p>

<div align="center">
<img src="docs/screenshots/demo-admin-02.png" alt="Admin console · Content review" width="100%">
</div>

<p align="center"><sub>Admin console · Content review</sub></p>

<div align="center">
<img src="docs/screenshots/demo-admin-03.png" alt="Admin console · Channel management" width="100%">
</div>

<p align="center"><sub>Admin console · Channel management</sub></p>

<div align="center">
<img src="docs/screenshots/demo-admin-04.png" alt="Admin console · Data board" width="100%">
</div>

<p align="center"><sub>Admin console · Data board</sub></p>

## Documentation

Start with [文档中心](docs/README.md), then in order:

| # | Document | Purpose |
| --- | --- | --- |
| 1 | [后端工程说明](MYREADME.md) | Sub-project responsibilities |
| 2 | [环境搭建与启动指南](docs/环境搭建与启动指南.md) | Dependencies, ports, Nacos, self-check |
| 3 | [需求文档](docs/需求文档.md) | Three-client feature baseline and milestones |
| 4 | [架构设计说明书](docs/架构设计说明书.md) | Layers, call chain, data architecture |
| 5 | [接口清单](docs/接口清单.md) | HTTP API summary |
| 6 | [数据库规范设计说明书](docs/心飞头条-数据库规范设计说明书.md) | Tables and sharding |
| 7 | [部署运维手册](docs/部署运维手册.md) | Packaging, release and troubleshooting |
| 8 | [开发规范](docs/开发规范.md) | Coding, branching, commits |
| 9 | [变更日志](CHANGELOG.md) | Version history |

## Limits

- The three original feature screenshots were hosted on temporary Alibaba OSS signed URLs that expired (2026-05-16); they were removed from the README to avoid broken images. The four demo screenshots above are the current ones.
- No load-test report or performance figures; the numbers above are structure and port statistics, not benchmark data.
- The system depends on Nacos, MySQL, Redis, Kafka, ZooKeeper, ES and FastDFS; a full start is demanding. The App H5 frontend can run standalone for preview.
- For learning and secondary-development reference; complete a security audit before production deployment.

## License

Apache-2.0, see [LICENSE](LICENSE).

## Contact

Technical questions, bug reports, cooperation and commercial licensing:

- Email: [itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ: 747011882 · QQ group: [661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- WeChat official account: 心飞为你飞 · scan to follow
  <img src="docs/心飞为你飞.jpg" alt="ITXINFEI WeChat official account QR code" width="160">
- Gitee: [gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub: [github.com/itxinfei](https://github.com/itxinfei)
