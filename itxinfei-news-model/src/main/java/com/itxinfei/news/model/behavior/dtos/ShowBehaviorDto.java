package com.itxinfei.news.model.behavior.dtos;


import com.itxinfei.news.model.annotation.IdEncrypt;
import com.itxinfei.news.model.article.pojos.ApArticle;
import lombok.Data;

import java.util.List;

@Data
public class ShowBehaviorDto {

    // 设备ID
    @IdEncrypt
    Integer equipmentId;
    List<ApArticle> articleIds;

}
