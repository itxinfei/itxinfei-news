package com.itxinfei.news.common.common.init;

import com.itxinfei.news.common.common.contants.Contants;
import com.itxinfei.news.common.jackson.ConfusionModule;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import tools.jackson.databind.json.JsonMapper;

@Configuration
public class InitJacksonConfig {

    @Bean
    public JsonMapper jsonMapper() {
        JsonMapper jsonMapper = ConfusionModule.registerModule(JsonMapper.builder());
        Contants.objectMapper = jsonMapper;
        return jsonMapper;
    }

}
