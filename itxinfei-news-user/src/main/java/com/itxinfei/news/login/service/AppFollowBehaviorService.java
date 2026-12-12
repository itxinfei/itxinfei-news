package com.itxinfei.news.login.service;

import com.itxinfei.news.model.behavior.dtos.FollowBehaviorDto;
import com.itxinfei.news.model.common.dtos.ResponseResult;

public interface AppFollowBehaviorService {
    /**
     * 存储关注行为数据
     */
    public ResponseResult saveFollowBehavior(FollowBehaviorDto dto);
}
