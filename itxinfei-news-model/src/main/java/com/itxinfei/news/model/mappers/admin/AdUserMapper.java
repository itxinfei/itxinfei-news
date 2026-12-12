package com.itxinfei.news.model.mappers.admin;

import com.itxinfei.news.model.admin.pojos.AdUser;

public interface AdUserMapper {

    AdUser selectByName(String name);
}