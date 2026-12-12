package com.itxinfei.news.article.apis;

import com.itxinfei.news.model.article.dtos.ArticleInfoDto;
import com.itxinfei.news.model.common.dtos.ResponseResult;

public interface ArticleInfoControllerApi {

    public ResponseResult loadArticleInfo(ArticleInfoDto dto);

    ResponseResult loadArticleBehavior(ArticleInfoDto dto);
}
