package com.itxinfei.news.images.service;

import com.itxinfei.news.common.kafka.messages.app.ApHotArticleMessage;

public interface HotArticleImageService {

    /**
     * 处理热点文章图片
     * @param message
     */
    public void handleHotImage(ApHotArticleMessage message);
}
