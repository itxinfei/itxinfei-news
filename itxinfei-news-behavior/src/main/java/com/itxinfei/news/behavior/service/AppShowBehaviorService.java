package com.itxinfei.news.behavior.service;

import com.itxinfei.news.model.behavior.dtos.ShowBehaviorDto;
import com.itxinfei.news.model.common.dtos.ResponseResult;

public interface AppShowBehaviorService {
    ResponseResult saveShowBehavior(ShowBehaviorDto dto);
}
