package com.itxinfei.news.crawler.test;

import com.itxinfei.news.crawler.config.CrawlerConfig;
import com.itxinfei.news.crawler.utils.SeleniumClient;
import com.itxinfei.news.model.crawler.core.cookie.CrawlerHtml;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
public class SeleniumClientTest {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(SeleniumClientTest.class);

    @Autowired
    private SeleniumClient seleniumClient;

    @Test
    public void test(){
        CrawlerHtml crawlerHtml =  seleniumClient.getCrawlerHtml("http://www.baidu.com",null,null);
        log.info("{}", crawlerHtml.getHtml());
    }

}