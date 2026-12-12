package com.itxinfei.news.media.service;

import com.itxinfei.news.model.common.dtos.ResponseResult;
import com.itxinfei.news.model.media.dtos.StatisticDto;

public interface StatisticsService {
	/**  
	* 查找图文统计数据  
	* @param dto  
	* @return  
	*/  
	ResponseResult findWmNewsStatistics(StatisticDto dto);
}