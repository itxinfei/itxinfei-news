<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：登录页（账户名 + 密码 + 协议勾选，登录走用户 store）
-->
<template>
  <div class="login">
    <div class="login-bg" />
    <div class="container">
      <img src="@/assets/logo_index.png" class="user-avatar" alt="心飞头条" />
      <el-form
        ref="ruleFormRef"
        :model="ruleForm"
        :rules="rules"
        status-icon
        class="login-ruleForm"
      >
        <el-form-item prop="name">
          <el-input v-model="ruleForm.name" type="text" autocomplete="off" placeholder="请输入账户名" />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="ruleForm.password"
            type="password"
            autocomplete="off"
            placeholder="请输入密码"
            @keyup.enter="submitForm"
          />
        </el-form-item>
        <div class="allow">
          <el-checkbox v-model="checked">我已阅读并同意</el-checkbox>
          <a href="javascript:;">用户协议</a>
          和
          <a href="javascript:;">隐私条款</a>
        </div>
        <el-form-item class="loginBtn">
          <el-button type="primary" @click="submitForm">登录</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/modules/user'

const router = useRouter()
const userStore = useUserStore()

const ruleFormRef = ref<FormInstance>()
const checked = ref(true)
const ruleForm = reactive({
  name: '',
  password: ''
})

const rules: FormRules<typeof ruleForm> = {
  name: [
    {
      validator: (_rule: unknown, value: string, callback: (error?: Error) => void) => {
        if (value === '') {
          callback(new Error('请输入登录用户名'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  password: [
    {
      validator: (_rule: unknown, value: string, callback: (error?: Error) => void) => {
        if (value === '') {
          callback(new Error('请输入密码'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}

async function submitForm(): Promise<void> {
  const { password, name } = ruleForm
  if (!name || !password) {
    ElMessage({
      message: '用户名和密码不能为空',
      type: 'warning'
    })
    return
  }
  // 登录
  const result = await userStore.login(name, password)
  if (result.code === 0) {
    router.replace({ path: '/index' }) // 跳转
  } else {
    ElMessage({
      message: result.errorMessage || '登录失败',
      type: 'error'
    })
  }
}
</script>

<style lang="scss" scoped>
.login {
  position: relative;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;

  // 背景图只铺在底层，卡片自身不透明，不使用整图铺满再遮罩
  .login-bg {
    position: absolute;
    inset: 0;
    background-image: url('../../assets/login_bg.jpg');
    background-size: cover;
  }

  .container {
    position: relative;
    z-index: 1;
    background-color: var(--surface-card);
    width: var(--login-card-w);
    max-width: calc(100% - var(--space-6));
    padding: var(--space-5) 0;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-float);

    img {
      width: 40%;
      display: block;
      margin: 0 auto var(--space-4);
    }
  }

  .login-ruleForm {
    padding: 0 var(--space-6) 0 var(--space-6);

    .allow {
      text-align: left;
      font-size: var(--font-small);
      margin-bottom: var(--space-5);
      color: var(--text-caption);

      a {
        color: var(--state-info);
      }

      .el-checkbox {
        margin-right: var(--space-2);
      }
    }

    .el-form-item {
      margin-bottom: var(--space-5);
    }

    .loginBtn {
      .el-button {
        width: 100%;
      }
    }
  }
}
</style>
