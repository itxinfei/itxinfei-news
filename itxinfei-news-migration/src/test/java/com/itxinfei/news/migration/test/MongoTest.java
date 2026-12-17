package com.itxinfei.news.migration.test;

import com.itxinfei.news.model.article.pojos.ApArticle;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.mongodb.core.MongoTemplate;

@SpringBootTest
public class MongoTest {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(MongoTest.class);

    @Autowired
    private MongoTemplate mongoTemplate;

    @Test
    public void testSave(){
        ApArticle apArticle = new ApArticle();
        apArticle.setId(22222);
        apArticle.setTitle("心飞头条测试");
        mongoTemplate.insert(apArticle);
    }

    @Test
    public void testGetOne(){
        ApArticle article = mongoTemplate.findById(22222, ApArticle.class);
        log.info("{}", article);
    }
}
