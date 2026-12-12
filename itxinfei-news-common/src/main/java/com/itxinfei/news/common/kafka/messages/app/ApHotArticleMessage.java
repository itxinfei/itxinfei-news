package com.itxinfei.news.common.kafka.messages.app;

import com.itxinfei.news.common.kafka.KafkaMessage;
import com.itxinfei.news.model.article.pojos.ApHotArticles;

public class ApHotArticleMessage extends KafkaMessage<ApHotArticles> {

    public ApHotArticleMessage(){}

    public ApHotArticleMessage(ApHotArticles data){
        super(data);
    }

    @Override
    public String getType() {
        return "hot-article";
    }
}
