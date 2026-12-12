package com.itxinfei.news.crawler.service.impl;

import com.itxinfei.news.crawler.service.CrawlerNewsCommentService;
import com.itxinfei.news.model.crawler.pojos.ClNewsComment;
import com.itxinfei.news.model.mappers.crawerls.ClNewsCommentMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@SuppressWarnings("all")
public class CrawlerNewsCommentServiceImpl implements CrawlerNewsCommentService {

    @Autowired
    private ClNewsCommentMapper clNewsCommentMapper;

    @Override
    public void saveClNewsComment(ClNewsComment clNewsComment) {
        clNewsCommentMapper.insertSelective(clNewsComment);
    }
}
