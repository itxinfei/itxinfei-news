package com.itxinfei.news.admin.config;

import org.springframework.boot.web.server.servlet.context.ServletComponentScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@ServletComponentScan("com.itxinfei.news.common.web.admin.security")
public class SecurityConfig {
}
