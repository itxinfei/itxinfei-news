package com.itxinfei.news.model.media.dtos;

import com.itxinfei.news.model.annotation.IdEncrypt;
import lombok.Data;

@Data
public class WmMaterialDto {

    @IdEncrypt
    private Integer id;

//    private String url;
}
