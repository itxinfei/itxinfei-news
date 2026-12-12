package com.itxinfei.news.images.config;

import org.springframework.boot.web.server.servlet.context.ServletComponentScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@ServletComponentScan("com.itxinfei.news.common.web.app.security")
public class SecurityConfig {

}