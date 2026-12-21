<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：登录页，对齐源项目 pages/login/index.vue
  weex input/router-link → uni-app input/uni.navigateTo
-->
<template>
  <view class="login-wrapper">
    <view class="log-top"><LoginTopBar /></view>
    <view class="bg-wrapper">
      <view class="input-wrapper">
        <text class="icon">{{ userIcon }}</text>
        <input
          v-model="params.phone"
          class="input"
          type="number"
          placeholder="请输入手机号"
          placeholder-class="input-placeholder"
        />
      </view>
      <view class="input-wrapper">
        <text class="icon">{{ passIcon }}</text>
        <input
          v-model="params.password"
          class="input"
          type="text"
          password
          placeholder="请输密码"
          placeholder-class="input-placeholder"
        />
      </view>
      <text class="button" @click="onLogin">登 录</text>
      <view class="more">
        <text class="go-register" @click="onTip">没有账号，去注册</text>
        <text class="go-home" @click="onGoHome">先看看，稍后登录</text>
      </view>
    </view>
    <view class="empty" />
  </view>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import LoginTopBar from '@/components/LoginTopBar.vue'
import { loginApi, setToken } from '@/api'
import { useAuthStore } from '@/store/auth'

const auth = useAuthStore()

const userIcon = ''
const passIcon = ''

const params = reactive({
  phone: '',
  password: '',
})

onLoad(() => {
  // 已登录直接进主页
  if (auth.isLoggedIn()) {
    uni.reLaunch({ url: '/pages/home/home' })
  }
})

/** 注册：未实现提示 */
function onTip(): void {
  uni.showToast({ title: '该功能暂未实现！', icon: 'none', duration: 3000 })
}

/** 稍后登录 → 进主页（未登录态浏览） */
function onGoHome(): void {
  uni.reLaunch({ url: '/pages/home/home' })
}

/** 登录 */
function onLogin(): void {
  if (params.phone === '' || params.password === '') {
    uni.showToast({ title: '请输入用户名或密码', icon: 'none', duration: 3000 })
    return
  }
  loginApi
    .login({ phone: params.phone, password: params.password })
    .then((d) => {
      if (d.code === 0 && d.data?.token) {
        setToken(d.data.token)
        auth.setToken(d.data.token)
        uni.reLaunch({ url: '/pages/home/home' })
      } else {
        uni.showToast({ title: '用户或密码错误', icon: 'none', duration: 3000 })
      }
    })
    .catch(() => {
      uni.showToast({ title: '登录失败，请重试', icon: 'none', duration: 3000 })
    })
}
</script>

<style lang="scss" scoped>
.login-wrapper {
  flex: 1;
  width: 750rpx;
  flex-direction: column;
  background-color: var(--bg-card);
}

.bg-wrapper {
  margin-top: var(--xf-space-6);
  margin-bottom: var(--xf-space-6);
  width: 750rpx;
  justify-content: center;
  align-items: center;
}

.log-top {
  width: 750rpx;
  height: 90rpx;
}

.empty {
  flex: 1;
  background-color: var(--bg-body);
}

.icon {
  font-family: 'fontawesome';
  color: var(--t-3);
  font-size: 32rpx;
}

.input-wrapper {
  flex-direction: row;
  width: 700rpx;
  border-bottom-width: 1rpx;
  border-bottom-color: var(--bd-2);
  padding: var(--xf-space-2) 0;
  align-items: center;
  margin: var(--xf-space-2) 0;
}

.input {
  flex: 1;
  border: none;
  line-height: 30rpx;
  font-size: 28rpx;
  color: var(--t-1);
  background-color: transparent;
  margin-left: var(--xf-space-4);
}

.input-placeholder {
  color: var(--t-3);
}

.more {
  margin-top: var(--xf-space-6);
  flex-direction: row;
}

.go-register,
.go-home {
  font-size: 24rpx;
  color: var(--t-3);
  text-decoration: underline;
  margin-right: var(--xf-space-6);
}

.button {
  margin-top: var(--xf-space-6);
  background-color: var(--c-brand);
  width: 690rpx;
  height: 70rpx;
  border-radius: var(--xf-radius-md);
  color: var(--xf-text-inverse);
  font-size: 32rpx;
  text-align: center;
  line-height: 70rpx;
}
</style>
