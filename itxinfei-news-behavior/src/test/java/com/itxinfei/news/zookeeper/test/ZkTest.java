package com.itxinfei.news.zookeeper.test;

import com.itxinfei.news.behavior.BehaviorJarApplication;
import com.itxinfei.news.common.zookeeper.sequence.Sequences;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@Disabled("需 dev 中间件 ZooKeeper(2181)；序号生成器 Sequences 依赖 ZK，未启动时容器启动被 curator 无限重连阻塞。ZK 就绪后可移除本注解手动执行")
@SpringBootTest(classes = BehaviorJarApplication.class)
public class ZkTest {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(ZkTest.class);

    @Autowired
    private Sequences sequences;

    @Test
    public void test1(){
        for(int i = 0;i<50;i++){
            Long aLong = sequences.sequenceApReadBehavior();
            log.info("{}----------------", aLong);
        }

    }
}
