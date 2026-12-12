package com.itxinfei.news.admin.controller.v1;


import com.itxinfei.news.admin.apis.LoginControllerApi;
import com.itxinfei.news.admin.service.UserLoginService;
import com.itxinfei.news.model.admin.pojos.AdUser;
import com.itxinfei.news.model.common.dtos.ResponseResult;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/login")
public class LoginController implements LoginControllerApi {

    @Autowired
    private UserLoginService userLoginService;

    @Override
    @PostMapping("/in")
    public ResponseResult login(@RequestBody AdUser user) {
        return userLoginService.login(user);
    }
}
