package com.itxinfei.news.crawler.service;

import com.itxinfei.news.model.crawler.pojos.ClNewsComment;

public interface CrawlerNewsCommentService {

    /**
     * 保存
     * @param clNewsComment
     */
    public void saveClNewsComment(ClNewsComment clNewsComment);
}
