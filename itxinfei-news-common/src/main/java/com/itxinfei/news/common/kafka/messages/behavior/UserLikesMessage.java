package com.itxinfei.news.common.kafka.messages.behavior;

import com.itxinfei.news.common.kafka.KafkaMessage;
import com.itxinfei.news.model.behavior.pojos.ApLikesBehavior;

public class UserLikesMessage extends KafkaMessage<ApLikesBehavior> {

    public UserLikesMessage(){}

    public UserLikesMessage(ApLikesBehavior data){
        super(data);
    }

    @Override
    public String getType() {
        return "user-likes";
    }
}
