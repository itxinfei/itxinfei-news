package com.itxinfei.news.login.apis;

import com.itxinfei.news.model.common.dtos.ResponseResult;
import com.itxinfei.news.model.user.pojos.ApUser;

public interface LoginControllerApi {

    ResponseResult login(ApUser user);
}
