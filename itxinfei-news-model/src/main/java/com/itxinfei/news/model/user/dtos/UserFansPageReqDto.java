package com.itxinfei.news.model.user.dtos;

import com.itxinfei.news.model.common.dtos.PageRequestDto;
import lombok.Data;

@Data
public class UserFansPageReqDto extends PageRequestDto {
    private String fansName;
    private Short level;
}
