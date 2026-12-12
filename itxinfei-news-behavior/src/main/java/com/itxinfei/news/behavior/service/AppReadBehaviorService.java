package com.itxinfei.news.behavior.service;

import com.itxinfei.news.model.behavior.dtos.ReadBehaviorDto;
import com.itxinfei.news.model.common.dtos.ResponseResult;

public interface AppReadBehaviorService {

    /**
     * 存储阅读数据
     * @param dto
     * @return
     */
    public ResponseResult saveReadBehavior(ReadBehaviorDto dto);
}
