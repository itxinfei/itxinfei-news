package com.itxinfei.news.admin.service;

import com.itxinfei.news.model.admin.pojos.AdUser;
import com.itxinfei.news.model.common.dtos.ResponseResult;

public interface UserLoginService {

    /**
     * 登录
     *
     * @param user
     * @return
     */
    ResponseResult login(AdUser user);


}
