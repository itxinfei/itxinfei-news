package com.itxinfei.news.article.config;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

@Configuration
@ComponentScan({"com.itxinfei.news.common.mysql.core","com.itxinfei.news.common.common.init","com.itxinfei.news.common.kafka","com.itxinfei.news.common.kafkastream","com.itxinfei.news.common.elasticsearch","com.itxinfei.news.common.mongo","com.itxinfei.news.common.web.inner"})
@EnableScheduling
public class InitConfig {
}
