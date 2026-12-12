package com.itxinfei.news.model.media.dtos;

import com.itxinfei.news.model.annotation.IdEncrypt;
import lombok.Data;

@Data
public class CommentReplytDto {

    @IdEncrypt
    private Integer commentId;
    private String content;

}
