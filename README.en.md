# Xinfei Headlines (itxinfei-news)

[中文](README.md) · English

A content platform that runs end to end: readers consume news in the app, writers publish from the self-media console, editors review and configure channels in the admin console. The backend is Spring Cloud microservices, search runs on Elasticsearch, behaviour data flows through Kafka, and the database is split into five by business domain.

This is not a demo: every service starts on its own, the gateway is the only entry point, and port allocation, Nacos configuration sets and sharding rules are all documented.

## Three clients

| Client | Tech | Responsibility |
| --- | --- | --- |
| App | uni-app 3 + Vue 3 + TS + Pinia + wot-design-uni | Read articles, search, favourites and follows, identity verification |
| Self-media (`wemedia`) | Vue 3 + Vite 8 + Element Plus | Write, publish, moderate comments, view statistics |
| Admin (`admin`) | Vue 3 + Vite 8 + Element Plus | Review content, manage users, configure channels, dashboards |

## Backend

| Layer | Choice |
| --- | --- |
| Framework | Spring Boot 4.0.10 + Spring Cloud 2025.1.1 + Gateway + OpenFeign |
| Registry / config | Nacos 3.3.0 |
| Messaging | Kafka 4.4.0 + Kafka Stream |
| Storage | MySQL 8.4.13 (MyCat sharding) + MongoDB + HBase |
| Search / cache | Elasticsearch 9.5.7 + Redis |
| Other | FastDFS + ZooKeeper + Quartz; identity verification via OCR and face comparison |

Services: `itxinfei-news-gateway` (10000, single entry), `itxinfei-news-login` (9001), `itxinfei-news-article` (9003), `itxinfei-news-behavior` (9004) and their companions.

## License

Apache License 2.0 — see [LICENSE](LICENSE).
## Contact

Questions, bug reports, cooperation and commercial licensing — reach me directly:

- Email: [itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ: 747011882 · QQ group: [661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- WeChat official account: 心飞为你飞 · scan to follow
  <img src="docs/心飞为你飞.jpg" alt="Xinfei WeChat official account QR code" width="160">
- Gitee: [gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub: [github.com/itxinfei](https://github.com/itxinfei)