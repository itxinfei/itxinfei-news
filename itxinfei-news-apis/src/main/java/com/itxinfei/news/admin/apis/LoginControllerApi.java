package com.itxinfei.news.admin.apis;

import com.itxinfei.news.model.admin.pojos.AdUser;
import com.itxinfei.news.model.common.dtos.ResponseResult;

public interface LoginControllerApi {

    /**
     * 登录
     * @param user
     * @return
     */
    public ResponseResult login(AdUser user);
}
