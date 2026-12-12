package com.itxinfei.news.common.kafka.messages;

import com.itxinfei.news.common.kafka.KafkaMessage;
import com.itxinfei.news.model.mess.app.UpdateArticle;

public class UpdateArticleMessage extends KafkaMessage<UpdateArticle> {

    public UpdateArticleMessage(){}

    public UpdateArticleMessage(UpdateArticle data){
        super(data);
    }

    @Override
    public String getType() {
        return "update-article";
    }
}
