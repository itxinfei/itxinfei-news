<template>
  <div class="user-container">
    <header>账号信息</header>
    <div class="wrap">
      <div class="form-item username">
        <label>
          <div>
            <img :src="headImg" class="user-avatar" alt="头像" />
            <br />
            <a href="javascript:;" style="color: var(--brand)" @click="showHead">更换头像</a>
          </div>
        </label>
        <div v-if="!editUser" class="rightContent">
          <dl>
            <dt>{{ user.name }}</dt>
            <dd>{{ user.intro }}</dd>
          </dl>
          <a href="javascript:;" style="color: var(--brand)" @click="beginEdit('user')">修改</a>
        </div>
        <div v-if="editUser" class="clause edituser">
          <el-form>
            <el-form-item label="名称" label-width="120px">
              <el-input v-model="userData.name" style="width: 30%" placeholder="请输入头条号名称" />
            </el-form-item>
            <el-form-item label="简介" label-width="120px">
              <el-input v-model="userData.intro" style="width: 30%" placeholder="请输入头条号简介" />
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
        <div class="rightContent">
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
        <div class="rightContent">
          <div class="clause">
            <span>绑定手机</span>{{ user.mobile }}
          </div>
        </div>
      </div>
      <div class="form-item userinfo">
        <label>邮箱</label>
        <div class="rightContent">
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
      <img v-if="showLocalImg" :src="localImg || ''" class="localimg" alt="预览" />
      <el-upload ref="uploadRef" :auto-upload="false" :limit="1" :on-change="onFileChange">
        <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
      </el-upload>
      <template #footer>
        <el-button @click="showHeadUpload = false">取 消</el-button>
        <el-button type="primary" @click="uploadHead">确 定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：账号信息，编辑资料与头像
 */
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, type UploadInstance } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { getUserProfile, updateUserProfile, updateUserHead } from '@/api/user'
import { setUser } from '@/utils/store'
import { useUserStore } from '@/store/modules/user'
import defaultAvatar from '@/assets/avatar.jpg'

const userStore = useUserStore()
const user = reactive<Record<string, unknown>>({})
const emailData = ref('')
const userData = ref<Record<string, unknown>>({})
const editEmail = ref(false)
const editUser = ref(false)
const showHeadUpload = ref(false)
const showLocalImg = ref(false)
const localImg = ref<string | null>(null)
const uploadRef = ref<UploadInstance>()

const headImg = computed(() => (user.photo as string) || defaultAvatar)

function getUploadInput(): HTMLInputElement | undefined {
  const inst = uploadRef.value as unknown as { input?: HTMLInputElement } | undefined
  return inst?.input
}

function onFileChange(): void {
  const input = getUploadInput()
  const file = input?.files?.[0]
  if (file) {
    localImg.value = URL.createObjectURL(file)
    showLocalImg.value = true
  }
}

function showHead(): void {
  uploadRef.value?.clearFiles()
  showHeadUpload.value = true
}

async function getUserData(): Promise<void> {
  const result = await getUserProfile()
  const data = result as unknown as Record<string, unknown>
  setUser(data)
  userStore.updateUser(data)
  Object.assign(user, data)
}

function beginEdit(type: 'email' | 'user'): void {
  if (checkOtherClose(type)) {
    ElMessage({ type: 'warning', message: '请关掉其他正在编辑的内容' })
    return
  }
  if (type === 'email') {
    editEmail.value = true
    emailData.value = (user.email as string) || ''
  } else if (type === 'user') {
    userData.value = { ...user }
    editUser.value = true
  }
}

function checkOtherClose(type: 'email' | 'user'): boolean {
  if (type === 'email') return editUser.value
  return editEmail.value
}

function cancelEdit(type: 'email' | 'user'): void {
  if (type === 'email') editEmail.value = false
  else if (type === 'user') editUser.value = false
}

async function saveEdit(type: 'email' | 'user'): Promise<void> {
  if (type === 'email') {
    const pattern = /^[A-Za-z0-9._%-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,4}$/
    if (emailData.value && emailData.value.match(pattern)) {
      await updateUserProfile({ ...user, email: emailData.value })
      await getUserData()
      editEmail.value = false
    } else {
      ElMessage({ type: 'warning', message: '邮箱格式不正确!' })
    }
  } else if (type === 'user') {
    if (userData.value && userData.value.name) {
      await updateUserProfile(userData.value)
      await getUserData()
      editUser.value = false
    } else {
      ElMessage({ type: 'warning', message: '头条号名称不能为空' })
    }
  }
}

async function uploadHead(): Promise<void> {
  const input = getUploadInput()
  const files = input?.files
  if (files && files.length) {
    const fd = new FormData()
    fd.append('photo', files[0], files[0].name)
    await updateUserHead(fd)
    ElMessage({ message: '上传成功', type: 'success' })
    await getUserData()
  } else {
    ElMessage({ message: '请选择一张图片', type: 'warning' })
  }
}

onMounted(() => {
  getUserData()
})
</script>

<style lang="scss" scoped>
.user-container {
  background-color: var(--surface-card);
  text-align: left;
  border: 1px solid var(--line);
  font-size: var(--font-base);

  .avatar-uploader {
    border: 1px dashed var(--line-strong);
    border-radius: var(--radius-md);
    cursor: pointer;
    position: relative;
    width: 178px;
    height: 178px;
    margin: 0 auto;
  }

  .localimg {
    width: 178px;
    height: 178px;
    border-radius: var(--radius-sm);
    position: absolute;
  }

  .avatar-uploader:hover {
    border-color: var(--brand);
  }

  .avatar-uploader-icon {
    font-size: var(--font-lg);
    color: var(--text-caption);
    width: 178px;
    height: 178px;
    line-height: 178px;
    text-align: center;
  }

  header {
    color: var(--text-title);
    height: 55px;
    line-height: 55px;
    padding: 0 var(--space-3);
    background-color: var(--surface-hover);
    border-bottom: 1px solid var(--line);
  }

  .wrap {
    padding: 0 var(--space-6) var(--space-8);

    .form-item {
      overflow: hidden;
      border-bottom: 1px solid var(--line);
      padding: var(--space-5) 0;

      &:last-child {
        border: none;
      }

      label {
        float: left;
        width: 80px;
        text-align: right;
        font-weight: normal;
        color: var(--text-title);

        img {
          width: 60px;
          height: 60px;
          border-radius: 50%;
        }
      }

      .rightContent {
        margin-left: 120px;
        overflow: hidden;
      }
    }
  }

  .username {
    .edituser {
      margin-left: var(--space-6);

      .btn-group {
        margin-left: 120px;
        margin-top: var(--space-4);
      }
    }

    .rightContent {
      display: flex;
      justify-content: space-between;
      margin-top: var(--space-2);

      dl {
        dt {
          font-size: var(--font-md);
        }

        dd {
          color: var(--text-caption);
          font-size: var(--font-xs);
          margin-top: var(--space-1);
        }
      }
    }
  }

  .userinfo {
    .rightContent {
      margin-top: calc(var(--space-5) * -1);
    }

    .clause {
      color: var(--text-body);
      border-bottom: 1px solid var(--line);
      line-height: 60px;

      .btn-group {
        margin-left: 120px;
        line-height: 40px;
        margin-bottom: var(--space-2);
      }

      &:last-child {
        border: none;
      }

      a {
        float: right;
        color: var(--brand);
      }

      span {
        color: var(--text-title);
        width: 120px;
        display: inline-block;
      }
    }
  }
}
</style>
