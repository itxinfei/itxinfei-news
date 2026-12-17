package com.itxinfei.news.admin.kafka.test;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.kafka.core.KafkaTemplate;

@SpringBootTest
public class KafkaTest {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(KafkaTest.class);

    @Autowired
    private KafkaTemplate<String,String> kafkaTemplate;

    @Test
    public void test(){
        try {
            kafkaTemplate.send("topic.test","123KEY","itxinfei...");
            log.info("==========消息发送了============");
            Thread.sleep(5000000);
        } catch (InterruptedException e) {
            log.error("test", e);
        }
    }
}
