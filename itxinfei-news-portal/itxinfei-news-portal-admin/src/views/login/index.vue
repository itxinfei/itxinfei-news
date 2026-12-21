<template>
  <div class="login">
    <div class="container">
      <img src="@/assets/logo_index.png" class="user-avatar" alt="心飞头条" />
      <el-form ref="formRef" :model="ruleForm" :rules="rules" class="login-ruleForm" status-icon>
        <el-form-item prop="name">
          <el-input v-model="ruleForm.name" type="text" autocomplete="off" placeholder="请输入账户名" />
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="ruleForm.password" type="password" autocomplete="off" placeholder="请输入密码" show-password />
        </el-form-item>
        <el-form-item class="loginBtn">
          <el-button type="primary" @click="submitForm">登录</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：登录页
 */
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { loginByUsername } from '@/api/login'

const router = useRouter()
const route = useRoute()

const formRef = ref<FormInstance>()
const ruleForm = reactive({ name: '', password: '' })

const rules: FormRules = {
  name: [{ required: true, message: '请输入登录用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

async function submitForm(): Promise<void> {
  if (!ruleForm.name || !ruleForm.password) {
    ElMessage({ message: '用户名和密码不能为空', type: 'warning' })
    return
  }
  const result = await loginByUsername(ruleForm.name, ruleForm.password)
  if (Number(result.code) === 0) {
    const redirect = (route.query.redirect as string) || '/index'
    router.replace({ path: redirect })
  } else {
    ElMessage({ message: (result.error_message as string) || '登录失败', type: 'error' })
  }
}
</script>

<style lang="scss" scoped>
.login {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: url('../../assets/login_bg.jpg');
  background-size: cover;

  .container {
    background-color: var(--surface-card);
    width: 30%;
    padding: var(--space-6) 0;

    img {
      width: 40%;
      display: block;
      margin: 0 auto var(--space-5);
    }
  }

  .login-ruleForm {
    padding: 0 var(--space-6);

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
