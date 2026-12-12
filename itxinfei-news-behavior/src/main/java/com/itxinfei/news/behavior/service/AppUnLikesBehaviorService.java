package com.itxinfei.news.behavior.service;

import com.itxinfei.news.model.behavior.dtos.UnLikesBehaviorDto;
import com.itxinfei.news.model.common.dtos.ResponseResult;

public interface AppUnLikesBehaviorService {

    /**
     * 保存不喜欢数据
     * @param dto
     * @return
     */
    public ResponseResult saveUnLikesBehavior(UnLikesBehaviorDto dto);
}
