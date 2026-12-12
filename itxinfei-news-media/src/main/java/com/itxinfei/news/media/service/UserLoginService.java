package com.itxinfei.news.media.service;

import com.itxinfei.news.model.common.dtos.ResponseResult;
import com.itxinfei.news.model.media.pojos.WmUser;

public interface UserLoginService {

    /**
     * 登录方法
     */
    public ResponseResult login(WmUser user);
}
