package com.itxinfei.news.behavior.test;

import com.itxinfei.news.behavior.BehaviorJarApplication;
import com.itxinfei.news.behavior.service.AppLikesBehaviorService;
import com.itxinfei.news.behavior.service.AppShowBehaviorService;
import com.itxinfei.news.model.article.pojos.ApArticle;
import com.itxinfei.news.model.behavior.dtos.LikesBehaviorDto;
import com.itxinfei.news.model.behavior.dtos.ShowBehaviorDto;
import com.itxinfei.news.model.user.pojos.ApUser;
import com.itxinfei.news.utils.threadlocal.AppThreadLocalUtils;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.ArrayList;
import java.util.List;

@Disabled("需 dev 中间件 ZooKeeper(2181)；behavior 容器内置 curator，ZK 未启动时容器启动被无限重连阻塞、用例无法结束。ZK 就绪后可移除本注解手动执行")
@SpringBootTest(classes = BehaviorJarApplication.class)
public class BehaviorTest {

    @Autowired
    private AppShowBehaviorService appShowBehaviorService;

    @Test
    public void testSave(){
        ApUser user = new ApUser();
        user.setId(1l);
        AppThreadLocalUtils.setUser(user);
        ShowBehaviorDto dto = new ShowBehaviorDto();
        List<ApArticle> list = new ArrayList<>();
        ApArticle apArticle = new ApArticle();
        apArticle.setId(10130);
        list.add(apArticle);
        dto.setArticleIds(list);
        appShowBehaviorService.saveShowBehavior(dto);
    }

    @Autowired
    private AppLikesBehaviorService appLikesBehaviorService;

    @Test
    public void testLikesSave(){
        ApUser user = new ApUser();
        user.setId(1l);
        AppThreadLocalUtils.setUser(user);
        LikesBehaviorDto dto = new LikesBehaviorDto();
        dto.setEntryId(10120);
        dto.setOperation((short)0);
        dto.setType((short)0);
        appLikesBehaviorService.saveLikesBehavior(dto);
    }

}
