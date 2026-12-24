package com.itxinfei.news.admin.kafka.test;

import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.kafka.core.KafkaTemplate;

@Disabled("需 dev 中间件 Kafka(9092)；且用例内 Thread.sleep(5000000) 会长时间阻塞构建，默认跳过。中间件就绪后可移除本注解手动执行")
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
