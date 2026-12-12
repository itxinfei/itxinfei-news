package com.itxinfei.news.user.apis;

import com.itxinfei.news.model.common.dtos.ResponseResult;
import com.itxinfei.news.model.user.dtos.UserRelationDto;

public interface UserRelationControllerApi {

    /**
     * 关注或取消关注
     */
    ResponseResult follow(UserRelationDto dto);
}
