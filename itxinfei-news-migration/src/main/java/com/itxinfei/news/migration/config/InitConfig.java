package com.itxinfei.news.migration.config;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

@Configuration
@ComponentScan({"com.itxinfei.news.common.common.init","com.itxinfei.news.common.mongo","com.itxinfei.news.common.mysql.core", "com.itxinfei.news.common.quartz","com.itxinfei.news.common.hbase","com.itxinfei.news.common.kafka"})
@EnableScheduling
public class InitConfig {
}