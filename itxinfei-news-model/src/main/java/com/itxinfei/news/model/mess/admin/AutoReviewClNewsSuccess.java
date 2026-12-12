package com.itxinfei.news.model.mess.admin;


import com.itxinfei.news.model.article.pojos.ApArticleConfig;
import com.itxinfei.news.model.article.pojos.ApArticleContent;
import com.itxinfei.news.model.article.pojos.ApAuthor;
import lombok.Data;

@Data
public class AutoReviewClNewsSuccess {
    private ApArticleConfig apArticleConfig;
    private ApArticleContent apArticleContent;
    private ApAuthor apAuthor;

}
