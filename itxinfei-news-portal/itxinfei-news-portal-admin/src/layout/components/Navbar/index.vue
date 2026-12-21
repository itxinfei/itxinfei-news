<template>
  <div class="navbar">
    <Hamburger class="hamburger-container" :is-active="appStore.sidebarCollapsed" :toggle-click="appStore.toggleSidebar" />
    <span class="company-container">心飞</span>
    <div class="right-menu">
      <el-tooltip content="搜索" effect="dark" placement="bottom">
        <el-input
          v-model="searchText"
          type="text"
          size="small"
          class="search-input"
          placeholder="请输入搜索的文章内容"
          :prefix-icon="Search"
          @keyup.enter="searchInfo"
        />
      </el-tooltip>
      <el-tooltip content="消息" effect="dark" placement="bottom">
        <span class="message-item">消息</span>
      </el-tooltip>
      <el-dropdown class="avatar-container right-menu-item" trigger="click">
        <div class="avatar-wrapper">
          <img :src="headImg" class="user-avatar" alt="头像" />
          <span class="user-name">{{ userName }}</span>
          <CaretBottom class="caret-icon" />
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="goToProfile">个人信息</el-dropdown-item>
            <el-dropdown-item divided @click="logout">退出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：顶部导航栏，折叠按钮、搜索、用户下拉
 */
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Search, CaretBottom } from '@element-plus/icons-vue'
import Hamburger from '@/components/Hamburger/index.vue'
import { useAppStore } from '@/store/modules/app'
import { useUserStore } from '@/store/modules/user'
import { clearUser } from '@/utils/store'
import defaultAvatar from '@/assets/avatar.jpg'

const router = useRouter()
const appStore = useAppStore()
const userStore = useUserStore()

const searchText = ref('')

const userName = computed(() => userStore.userInfo?.name || '未登录')
const headImg = computed(() => userStore.userInfo?.photo || defaultAvatar)

function toggleSideBar(): void {
  appStore.toggleSidebar()
}

function logout(): void {
  clearUser()
  userStore.reset()
  router.replace({ path: '/login' })
}

function goToProfile(): void {
  router.push({ path: '/user/center' })
}

function searchInfo(): void {
  router.push({ path: '/article/list', query: { searchText: searchText.value } })
}

// 监听用户信息变化（其他页面改了用户资料后同步）
import emitter from '@/utils/event'
emitter.on('userChange', () => {
  userStore.refresh()
})
</script>

<style lang="scss" scoped>
.navbar {
  height: var(--navbar-height);
  line-height: var(--navbar-height);

  .hamburger-container {
    float: left;
    padding-top: var(--space-1);
    margin-left: var(--space-2);
  }

  .company-container {
    height: var(--navbar-height);
    float: left;
    padding: 0 var(--space-2);
  }

  .right-menu {
    float: right;
    height: 100%;

    .right-menu-item {
      display: inline-block;
      margin: 0 var(--space-2);
    }

    .search-input {
      width: 180px;
      margin-right: var(--space-5);
    }

    .message-item {
      margin-right: var(--space-5);
    }

    .avatar-container {
      height: var(--navbar-height);
      margin-right: var(--space-6);

      .avatar-wrapper {
        cursor: pointer;
        position: relative;
        display: flex;
        align-items: center;

        .user-avatar {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          vertical-align: middle;
        }

        .user-name {
          margin-left: var(--space-2);
        }

        .caret-icon {
          cursor: pointer;
          position: absolute;
          right: -20px;
          top: var(--space-4);
          font-size: var(--font-xs);
        }
      }
    }
  }
}
</style>
