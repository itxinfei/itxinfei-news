package com.itxinfei.news.admin.kafka;

import com.itxinfei.news.common.kafka.KafkaListener;
import org.apache.kafka.clients.consumer.Consumer;
import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.springframework.stereotype.Component;

@Component
public class TestKafkaListener implements KafkaListener {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(TestKafkaListener.class);

    @Override
    public String topic() {
        return "topic.test";
    }

    @Override
    public void onMessage(ConsumerRecord data, Consumer consumer) {
        log.info("===接收到的消息为===》{}", data);
    }

    @Override
    public void onMessage(Object o) {

    }
}
