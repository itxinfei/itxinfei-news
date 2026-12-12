package com.itxinfei.news.crawler.test;

import com.itxinfei.news.common.kafka.KafkaSender;
import com.itxinfei.news.common.kafka.messages.SubmitArticleAuthMessage;
import com.itxinfei.news.model.mess.admin.SubmitArticleAuto;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
public class JobTest {

    @Autowired
    KafkaSender kafkaSender;

    @Test
    public void test() {
        SubmitArticleAuto submitArticleAuto = new SubmitArticleAuto();
        submitArticleAuto.setArticleId(35182);
        submitArticleAuto.setType(SubmitArticleAuto.ArticleType.CRAWLER);
        SubmitArticleAuthMessage authMessage = new SubmitArticleAuthMessage();
        authMessage.setData(submitArticleAuto);
        kafkaSender.sendSubmitArticleAuthMessage(authMessage);
    }
}
