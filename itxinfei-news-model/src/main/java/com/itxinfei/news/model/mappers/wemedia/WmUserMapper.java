package com.itxinfei.news.model.mappers.wemedia;

import com.itxinfei.news.model.media.pojos.WmUser;

public interface WmUserMapper {
    WmUser selectByName(String name);

    WmUser selectById(Long id);
}