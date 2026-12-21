<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：账户信息页（头条号资料编辑、邮箱修改、头像上传）
-->
<template>
  <div class="user-container">
    <header class="page-header">账号信息</header>
    <div class="wrap">
      <div class="form-item username">
        <label>
          <div class="avatar-block">
            <img :src="headImg" class="user-avatar" alt="头条号头像" />
            <br />
            <a href="javascript:;" class="link-primary" @click="showHead">更换头像</a>
          </div>
        </label>
        <div v-if="!editUser" class="right-content">
          <dl>
            <dt>{{ user.name }}</dt>
            <dd>{{ user.intro }}</dd>
          </dl>
          <a href="javascript:;" class="link-primary" @click="beginEdit('user')">修改</a>
        </div>
        <div v-if="editUser" class="clause edit-user">
          <el-form>
            <el-form-item label-width="120px" label="名称">
              <el-input v-model="userData.name" placeholder="请输入头条号名称" />
            </el-form-item>
            <el-form-item label-width="120px" label="简介">
              <el-input v-model="userData.intro" placeholder="请输入头条号简介" />
            </el-form-item>
          </el-form>
          <div class="btn-group">
            <el-button size="small" type="primary" @click="saveEdit('user')">保存</el-button>
            <el-button size="small" @click="cancelEdit('user')">取消</el-button>
          </div>
        </div>
      </div>
      <div class="form-item userinfo">
        <label>账号信息</label>
        <div class="right-content">
          <div class="clause">
            <span>头条号类型</span>个人
          </div>
          <div class="clause">
            <span>头条号ID</span>{{ user.id }}
          </div>
        </div>
      </div>
      <div class="form-item userinfo">
        <label>登录方式</label>
        <div class="right-content">
          <div class="clause">
            <span>绑定手机</span>{{ user.mobile }}
          </div>
        </div>
      </div>
      <div class="form-item userinfo">
        <label>邮箱</label>
        <div class="right-content">
          <div v-if="!editEmail" class="clause">
            <span>{{ user.email }}</span>
            <a href="javascript:;" @click="beginEdit('email')">修改邮箱</a>
          </div>
          <div v-if="editEmail" class="clause">
            <span>邮箱</span>
            <el-input v-model="emailData" placeholder="请输入邮箱地址" />
            <div class="btn-group">
              <el-button size="small" type="primary" @click="saveEdit('email')">保存</el-button>
              <el-button size="small" @click="cancelEdit('email')">取消</el-button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <el-dialog v-model="showHeadUpload" title="上传头像">
      <img v-if="showLocalImg" class="local-img" :src="localImg" alt="本地预览" />
      <el-upload
        ref="myUpload"
        class="avatar-uploader"
        :auto-upload="false"
        :limit="1"
        :show-file-list="false"
        :on-change="fileChange"
      >
        <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
      </el-upload>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showHeadUpload = false">取 消</el-button>
          <el-button type="primary" @click="uploadHead">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import type { UploadInstance } from 'element-plus'
import { getUserProfile, updateUserProfile, updateUserHead } from '@/api/user'
import { useUserStore } from '@/store/modules/user'
import type { UserProfile } from '@/types/api'
import avatarImg from '@/assets/avatar.jpg'

const userStore = useUserStore()

const user = ref<UserProfile>({})
const emailData = ref('') // 邮箱
const userData = ref<UserProfile>({}) // 用户信息编辑态
const editEmail = ref(false) // 编辑邮箱
const editUser = ref(false) // 编辑用户信息
const showHeadUpload = ref(false)
const showLocalImg = ref(false) // 显示本地图片
const localImg = ref('')
const myUpload = ref<UploadInstance>()
let headFile: File | null = null // 待上传的头像文件

const headImg = computed(() => (user.value.photo ? user.value.photo : avatarImg))

onMounted(() => {
  getUser() // 获取用户个人资料
})

/** 选择文件后本地预览 */
function fileChange(uploadFile: { raw?: File }): void {
  const file = uploadFile.raw
  if (file) {
    headFile = file
    localImg.value = URL.createObjectURL(file)
    showLocalImg.value = true
  }
}

/** 显示上传头像的弹层 */
function showHead(): void {
  myUpload.value?.clearFiles() // 清除垃圾数据
  showHeadUpload.value = true
}

/** 拉取用户资料并回写缓存 */
async function getUser(): Promise<void> {
  const result = await getUserProfile() // 获取用户数据
  const profile = result.data
  if (profile) {
    userStore.applyProfile(profile) // 更新数据到缓存中
    user.value = profile
  }
}

/** 进入编辑态 */
function beginEdit(type: 'email' | 'user'): void {
  if (checkOtherClose(type)) {
    ElMessage({ type: 'warning', message: '请关掉其他正在编辑的内容' })
    return
  }
  if (type === 'email') {
    editEmail.value = true
    emailData.value = user.value.email ?? ''
  } else if (type === 'user') {
    userData.value = { ...user.value } // 解构赋值，避免对象自动同步到原数据
    editUser.value = true
  }
}

/** 检查其他编辑状态是否已关闭 */
function checkOtherClose(type: 'email' | 'user'): boolean {
  if (type === 'email') {
    return editUser.value
  }
  if (type === 'user') {
    return editEmail.value
  }
  return false
}

/** 取消编辑 */
function cancelEdit(type: 'email' | 'user'): void {
  if (type === 'email') {
    editEmail.value = false
  } else if (type === 'user') {
    editUser.value = false
  }
}

/** 保存编辑 */
async function saveEdit(type: 'email' | 'user'): Promise<void> {
  if (type === 'email') {
    const pattern = /^[A-Za-z0-9._%-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,4}$/
    if (emailData.value && emailData.value.match(pattern)) {
      await updateUserProfile({ ...user.value, email: emailData.value })
      await getUser() // 重新加载数据
      editEmail.value = false // 保存成功关闭
    } else {
      ElMessage({ type: 'warning', message: '邮箱格式不正确!' })
    }
  } else if (type === 'user' && userData.value) {
    if (userData.value.name) {
      await updateUserProfile(userData.value)
      await getUser() // 重新加载数据
      editUser.value = false // 保存成功关闭
    } else {
      ElMessage({ type: 'warning', message: '头条号名称不能为空' })
    }
  }
}

/** 修改头像 */
async function uploadHead(): Promise<void> {
  if (headFile) {
    const fd = new FormData()
    fd.append('photo', headFile, headFile.name)
    await updateUserHead(fd)
    ElMessage({ message: '上传成功', type: 'success' })
    await getUser() // 重新加载数据
  } else {
    ElMessage({ message: '请选择一张图片', type: 'warning' })
  }
}
</script>

<style lang="scss" scoped>
.user-container {
  background-color: var(--surface-card);
  text-align: left;
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius-lg);
  font-size: var(--font-small);

  .page-header {
    color: var(--text-title);
    height: var(--space-6);
    line-height: var(--space-6);
    padding: 0 var(--space-4);
    background-color: var(--fill-hover);
    border-bottom: var(--border-width) solid var(--line);
  }

  .avatar-uploader {
    border: var(--border-width) dashed var(--line-strong);
    border-radius: var(--radius-md);
    cursor: pointer;
    position: relative;
    width: calc(var(--space-6) * 5 + var(--space-4));
    height: calc(var(--space-6) * 5 + var(--space-4));
    margin: 0 auto;
    overflow: hidden;

    &:hover {
      border-color: var(--brand);
    }
  }

  .avatar-uploader-icon {
    font-size: var(--font-display);
    color: var(--text-caption);
    width: calc(var(--space-6) * 5 + var(--space-4));
    height: calc(var(--space-6) * 5 + var(--space-4));
    line-height: calc(var(--space-6) * 5 + var(--space-4));
    text-align: center;
  }

  .local-img {
    width: calc(var(--space-6) * 5 + var(--space-4));
    height: calc(var(--space-6) * 5 + var(--space-4));
    border-radius: var(--radius-sm);
    position: absolute;
  }

  .wrap {
    padding: 0 var(--space-6) var(--space-6);

    .form-item {
      overflow: hidden;
      border-bottom: var(--border-width) solid var(--line);
      padding: var(--space-5) 0;

      &:last-child {
        border: none;
      }

      label {
        float: left;
        width: calc(var(--space-6) * 2);
        text-align: right;
        font-weight: normal;
        color: var(--text-title);

        img {
          width: calc(var(--space-6) * 1.5);
          height: calc(var(--space-6) * 1.5);
          border-radius: 50%;
        }
      }

      .right-content {
        margin-left: calc(var(--space-6) * 2 + var(--space-4));
        overflow: hidden;
      }
    }
  }

  .username {
    .edit-user {
      margin-left: calc(var(--space-6) * 2 + var(--space-2));

      .btn-group {
        margin-left: calc(var(--space-6) * 2 + var(--space-4));
        margin-top: var(--space-5);
      }
    }

    .right-content {
      display: flex;
      justify-content: space-between;
      margin-top: var(--space-2);

      dl {
        dt {
          font-size: var(--font-block);
        }

        dd {
          color: var(--text-caption);
          font-size: var(--font-caption);
          margin-top: var(--space-1);
          word-break: break-all;
        }
      }
    }
  }

  .userinfo {
    padding-bottom: 0;

    .right-content {
      margin-top: calc(var(--space-2) * -1);
    }

    .clause {
      color: var(--text-body);
      border-bottom: var(--border-width) solid var(--line);
      line-height: calc(var(--space-6) * 1.5);

      .btn-group {
        margin-left: calc(var(--space-6) * 2 + var(--space-4));
        line-height: var(--space-5);
        margin-bottom: var(--space-2);
      }

      &:last-child {
        border: none;
      }

      a {
        float: right;
        color: var(--state-info);
      }

      a.link-primary {
        color: var(--state-info);
      }

      span {
        color: var(--text-title);
        width: calc(var(--space-6) * 2);
        display: inline-block;
      }
    }
  }

  .el-input {
    width: auto;
    max-width: calc(100% - calc(var(--space-6) * 2 + var(--space-4)));
  }
}
</style>
