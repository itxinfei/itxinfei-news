package com.itxinfei.news.admin.config;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

@Configuration
@ComponentScan({"com.itxinfei.news.common.mysql.core","com.itxinfei.news.common.common.init","com.itxinfei.news.common.quartz"})
@MapperScan("com.itxinfei.news.admin.dao")
@EnableScheduling
public class InitConfig {
}
