package com.itxinfei.news.behavior.service;

import com.itxinfei.news.model.behavior.dtos.LikesBehaviorDto;
import com.itxinfei.news.model.common.dtos.ResponseResult;

public interface AppLikesBehaviorService {

    public ResponseResult saveLikesBehavior(LikesBehaviorDto dto);
}
