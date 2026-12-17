package com.itxinfei.news.admin.service.impl;

import com.itxinfei.news.admin.service.UserLoginService;
import com.itxinfei.news.model.admin.pojos.AdUser;
import com.itxinfei.news.model.common.dtos.ResponseResult;
import com.itxinfei.news.model.common.enums.AppHttpCodeEnum;
import com.itxinfei.news.model.mappers.admin.AdUserMapper;
import com.itxinfei.news.utils.jwt.AppJwtUtil;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@SuppressWarnings("all")
public class UserLoginServiceImpl implements UserLoginService {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(UserLoginServiceImpl.class);

    @Autowired
    private AdUserMapper adUserMapper;

    /**
     * 登录
     * @param user
     * @return
     */
    @Override
    public ResponseResult login(AdUser user) {
        //打印user
        log.info("登录用户：{}", user);
        if(StringUtils.isEmpty(user.getName())&&StringUtils.isEmpty(user.getPassword())){
            return ResponseResult.errorResult(AppHttpCodeEnum.PARAM_REQUIRE,"用户和密码不能为空");
        }
        AdUser adUser = adUserMapper.selectByName(user.getName());
        //查询到的用户信息
        log.info("数据库中数据：{}", adUser);

        if(adUser==null){
            return ResponseResult.errorResult(AppHttpCodeEnum.DATA_NOT_EXIST,"用户不存在");
        }else{
            if(user.getPassword().equals(adUser.getPassword())){
                Map<String,Object> map = new HashMap<>();
                adUser.setPassword("");
                adUser.setSalt("");
                map.put("token", AppJwtUtil.getToken(adUser));
                map.put("user",adUser);
                log.info("token:{}", map);
                return ResponseResult.okResult(map);
            }else{
                return ResponseResult.errorResult(AppHttpCodeEnum.LOGIN_PASSWORD_ERROR);
            }
        }

    }
}
