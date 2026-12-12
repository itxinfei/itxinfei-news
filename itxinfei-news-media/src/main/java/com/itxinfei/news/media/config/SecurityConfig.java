package com.itxinfei.news.media.config;

import org.springframework.boot.web.server.servlet.context.ServletComponentScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@ServletComponentScan("com.itxinfei.news.common.web.wm.security")
public class SecurityConfig {
}
