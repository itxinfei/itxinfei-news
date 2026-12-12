package com.itxinfei.news.migration.service;

import com.itxinfei.news.model.article.pojos.ApArticleConfig;

import java.util.List;

public interface ApArticleConfigService {

    public List<ApArticleConfig> queryByArticleIds(List<String> ids);

    public ApArticleConfig getByArticleId(Integer id);
}
