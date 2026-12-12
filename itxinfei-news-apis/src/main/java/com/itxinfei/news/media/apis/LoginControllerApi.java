package com.itxinfei.news.media.apis;

import com.itxinfei.news.model.common.dtos.ResponseResult;
import com.itxinfei.news.model.media.pojos.WmUser;

public interface LoginControllerApi {

    public ResponseResult login(WmUser user);
}
