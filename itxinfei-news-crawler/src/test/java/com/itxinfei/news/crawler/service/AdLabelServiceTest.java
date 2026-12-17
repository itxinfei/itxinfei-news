package com.itxinfei.news.crawler.service;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
public class AdLabelServiceTest {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(AdLabelServiceTest.class);

    @Autowired
    private AdLabelService adLabelService;

    @Test
    public void testGetLabelIds(){
        String labelIds = adLabelService.getLabelIds("java,docker,8888xxxx");
        log.info("{}", labelIds);
    }

    @Test
    public void testGetAdChannelByLabelIds(){
        Integer adChannelByLabelIds = adLabelService.getAdChannelByLabelIds("1,2");
        log.info("{}", adChannelByLabelIds);
    }
}
