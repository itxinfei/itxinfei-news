package com.itxinfei.news.common.kafka.messages.behavior;

import com.itxinfei.news.common.kafka.KafkaMessage;
import com.itxinfei.news.model.behavior.pojos.ApReadBehavior;

public class UserReadMessage extends KafkaMessage<ApReadBehavior> {

    public UserReadMessage(){}

    public UserReadMessage(ApReadBehavior data){
        super(data);
    }

    @Override
    public String getType() {
        return "user-read";
    }
}
