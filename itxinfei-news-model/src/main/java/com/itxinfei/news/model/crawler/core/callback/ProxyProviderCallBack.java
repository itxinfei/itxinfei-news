package com.itxinfei.news.model.crawler.core.callback;

import com.itxinfei.news.model.crawler.core.proxy.CrawlerProxy;

import java.util.List;

/**
 * IP池更新回调
 */
public interface ProxyProviderCallBack {
    public List<CrawlerProxy> getProxyList();

    public void unavilable(CrawlerProxy crawlerProxy);
}