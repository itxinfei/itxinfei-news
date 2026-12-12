package com.itxinfei.news.login.service;

import com.itxinfei.news.model.common.dtos.ResponseResult;
import com.itxinfei.news.model.user.dtos.UserRelationDto;

public interface AppUserRelationService {

    /**
     * 用户的关注或取消关注
     * @param dto
     * @return
     */
    public ResponseResult follow(UserRelationDto dto);
}
