<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：顶部导航（折叠按钮、品牌名、全局搜索、消息、用户菜单）
-->
<template>
  <div class="navbar">
    <hamburger :is-active="sidebar.opened" class="hamburger-container" @toggleClick="toggleSideBar" />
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
        <span class="right-menu-item message-item">消息</span>
      </el-tooltip>
      <el-dropdown class="avatar-container right-menu-item" trigger="click">
        <div class="avatar-wrapper">
          <img :src="headImg" class="user-avatar" alt="用户头像" />
          <span class="user-name">{{ userName }}</span>
          <el-icon class="caret"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="goToUserCenter">个人信息</el-dropdown-item>
            <el-dropdown-item @click="goToGit">git地址</el-dropdown-item>
            <el-dropdown-item divided @click="logout">退出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search, ArrowDown } from '@element-plus/icons-vue'
import Hamburger from '@/components/Hamburger/index.vue'
import { useAppStore } from '@/store/modules/app'
import { useUserStore } from '@/store/modules/user'
import avatarImg from '@/assets/avatar.jpg'

const appStore = useAppStore()
const userStore = useUserStore()
const router = useRouter()

const sidebar = appStore.sidebar
const searchText = ref('')

const userName = computed(() => userStore.user.name || '未登录')
const headImg = computed(() => (userStore.user.photo ? userStore.user.photo : avatarImg))

// 收缩或者展开左侧菜单
function toggleSideBar(): void {
  appStore.toggleSidebar(false)
}

function logout(): void {
  userStore.logout() // 退出前要清除掉用户的信息
  router.replace({ path: '/login' })
}

function goToGit(): void {
  // 去掉 git 的地址（占位项，与原工程行为一致）
  window.location.href = '#'
}

function goToUserCenter(): void {
  router.push('/user/center')
}

function searchInfo(): void {
  if (searchText.value) {
    // 搜索内容
    router.push({ path: '/article/list', query: { searchText: searchText.value } })
  } else {
    router.push({ path: '/article/list', query: {} })
  }
}
</script>

<style lang="scss" scoped>
.navbar {
  height: var(--header-h);
  line-height: var(--header-h);
  background: var(--surface-card);
  border-bottom: var(--border-width) solid var(--line);
  box-shadow: var(--shadow-card);
  position: relative;

  .hamburger-container {
    float: left;
    padding-top: var(--space-2);
    margin-left: var(--space-3);
  }

  .company-container {
    height: var(--header-h);
    float: left;
    padding: 0 var(--space-3);
    font-size: var(--font-block);
    color: var(--text-title);
  }

  .right-menu {
    float: right;
    height: 100%;

    &:focus {
      outline: none;
    }

    .right-menu-item {
      display: inline-block;
      margin: 0 var(--space-2);
      color: var(--text-body);
    }

    .search-input {
      width: var(--search-w);
      margin-right: var(--space-5);
    }

    .message-item {
      line-height: var(--header-h);
    }

    .avatar-container {
      height: var(--header-h);
      margin-right: var(--space-6);

      .avatar-wrapper {
        cursor: pointer;
        position: relative;
        display: flex;
        align-items: center;

        .user-avatar {
          width: var(--avatar-size);
          height: var(--avatar-size);
          border-radius: 50%;
          vertical-align: middle;
        }

        .user-name {
          margin-left: var(--space-3);
        }

        .caret {
          cursor: pointer;
          margin-left: var(--space-1);
          font-size: var(--font-caption);
        }
      }
    }
  }
}
</style>
