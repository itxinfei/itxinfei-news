package com.itxinfei.news.behavior.config;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@ComponentScan({"com.itxinfei.news.common.common.init","com.itxinfei.news.common.kafka","com.itxinfei.news.common.web.inner"})
public class InitConfig {
}
