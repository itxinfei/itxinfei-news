<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：个人中心页，对齐源项目 pages/my/index.vue。
  weex scroller/wxc-button → uni-app scroll-view/自定义按钮
-->
<template>
  <view class="xf-app my-page">
    <scroll-view class="scroller" scroll-y :show-scrollbar="true">
      <view class="header">
        <image class="avatar" :src="user.image || defaultAvatar" mode="aspectFill" />
        <view class="meta">
          <text class="name">{{ user.name || '未设置昵称' }}</text>
          <text v-if="user.phone" class="phone">{{ user.phone }}</text>
          <text v-if="user.isCertification" class="cert">已认证</text>
        </view>
        <view class="edit-btn" @click="toggleEdit">编辑资料</view>
      </view>

      <view class="stats">
        <view class="stat" @click="openList('follows')">
          <text class="num">{{ stats.follows || 0 }}</text>
          <text class="label">关注</text>
        </view>
        <view class="stat" @click="openList('fans')">
          <text class="num">{{ stats.fans || 0 }}</text>
          <text class="label">粉丝</text>
        </view>
        <view class="stat" @click="openList('collections')">
          <text class="num">{{ stats.collections || 0 }}</text>
          <text class="label">收藏</text>
        </view>
      </view>

      <view v-if="editing" class="edit">
        <input class="ipt" :value="form.name" placeholder="昵称" placeholder-class="ipt-placeholder" @input="onInput('name', $event)" />
        <input class="ipt" :value="form.image" placeholder="头像地址" placeholder-class="ipt-placeholder" @input="onInput('image', $event)" />
        <view class="sex-row">
          <text :class="form.sex ? 'sex sex--active' : 'sex'" @click="form.sex = true">男</text>
          <text :class="form.sex ? 'sex' : 'sex sex--active'" @click="form.sex = false">女</text>
        </view>
        <view class="save-btn" @click="save">保存</view>
      </view>

      <view v-if="listTitle" class="list">
        <view class="list-header">
          <text class="list-title">{{ listTitle }}</text>
          <text class="list-close" @click="closeList">关闭</text>
        </view>
        <view v-for="item in list" :key="item.id || item.articleId" class="list-item">
          <view v-if="listType === 'collections'" class="item-main" @click="openArticle(item)">
            <text class="item-title">{{ item.title }}</text>
            <text class="item-sub">{{ item.authorName }} · {{ item.collectionTime }}</text>
          </view>
          <view v-else class="item-main">
            <text class="item-title">{{ listType === 'follows' ? item.followName : item.fansName }}</text>
          </view>
        </view>
        <text v-if="list.length === 0" class="empty">暂无数据</text>
      </view>
    </scroll-view>
    <TabBar active="my" />
  </view>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import TabBar from '@/components/TabBar.vue'
import { userApi, center, follows, fans, collections, profile } from '@/api'
import { useAuthStore } from '@/store/auth'
import type { UserCenter, UserListItem, UserProfile } from '@/api'

const auth = useAuthStore()
const defaultAvatar = 'https://p3.pstatp.com/thumb/1480/7186611868'
const user = reactive<UserProfile>({})
const stats = reactive<UserCenter>({})
const editing = ref(false)
const form = reactive({ name: '', image: '', sex: true })
const listTitle = ref('')
const listType = ref('')
const list = ref<UserListItem[]>([])

onLoad(() => {
  if (!auth.isLoggedIn()) {
    uni.navigateTo({ url: '/pages/login/login' })
    return
  }
  loadCenter()
})

/** 加载用户中心 */
function loadCenter(): void {
  center()
    .then((d) => {
      if (d.code === 0) {
        Object.assign(stats, d.data)
        Object.assign(user, d.data.user || {})
        form.name = user.name || ''
        form.image = user.image || ''
        form.sex = user.sex == null ? true : user.sex
      } else {
        uni.showToast({ title: d.error_message || '加载失败', icon: 'none', duration: 3000 })
      }
    })
    .catch((e) => console.error('[my] center error', e))
}

function toggleEdit(): void {
  editing.value = !editing.value
}

function onInput(key: 'name' | 'image', e: { detail: { value: string } }): void {
  form[key] = e.detail.value
}

/** 保存资料 */
function save(): void {
  if (!form.name) {
    uni.showToast({ title: '昵称不能为空', icon: 'none', duration: 3000 })
    return
  }
  profile({ name: form.name, image: form.image, sex: form.sex })
    .then((d) => {
      if (d.code === 0) {
        editing.value = false
        uni.showToast({ title: '保存成功', icon: 'none', duration: 3000 })
        loadCenter()
      } else {
        uni.showToast({ title: d.error_message || '保存失败', icon: 'none', duration: 3000 })
      }
    })
    .catch((e) => console.error('[my] save error', e))
}

/** 打开关注/粉丝/收藏列表 */
function openList(type: 'follows' | 'fans' | 'collections'): void {
  listType.value = type
  listTitle.value = type === 'follows' ? '我的关注' : type === 'fans' ? '我的粉丝' : '我的收藏'
  let p: Promise<unknown>
  if (type === 'follows') p = follows(1, 20)
  else if (type === 'fans') p = fans(1, 20)
  else p = collections(1, 20)
  p
    .then((d) => {
      const res = d as { code: number; data: UserListItem[]; error_message?: string }
      if (res.code === 0) list.value = res.data || []
      else uni.showToast({ title: res.error_message || '加载失败', icon: 'none', duration: 3000 })
    })
    .catch((e) => console.error('[my] openList error', e))
}

function closeList(): void {
  listTitle.value = ''
  listType.value = ''
  list.value = []
}

/** 打开收藏的文章详情 */
function openArticle(item: UserListItem): void {
  const ims: string[] = item.images ? String(item.images).replace(/[\[\]]/gi, '').split(',') : []
  const query = [
    `id=${encodeURIComponent(item.articleId || '')}`,
    `title=${encodeURIComponent(item.title || '')}`,
    `comment=0`,
    `authorId=${encodeURIComponent(item.authorId || '')}`,
    `source=${encodeURIComponent(item.authorName || '')}`,
    `date=${item.publishTime || item.collectionTime || 0}`,
    `type=${ims.length === 2 ? 1 : ims.length}`,
    `image=${encodeURIComponent(ims.join(','))}`,
    `icon=`,
  ].join('&')
  uni.navigateTo({ url: `/pages/article/article?${query}` })
}

void userApi
</script>

<style lang="scss" scoped>
.my-page {
  flex-direction: column;
}

.scroller {
  flex: 1;
  min-height: 0;
  width: 750rpx;
}

.header {
  height: 320rpx;
  padding: var(--xf-space-6) var(--xf-space-6) var(--xf-space-6);
  background-color: var(--c-danger);
  flex-direction: row;
  align-items: center;
}

.avatar {
  width: 140rpx;
  height: 140rpx;
  border-radius: var(--xf-radius-full);
  border-width: 4rpx;
  border-color: var(--xf-text-inverse);
}

.meta {
  flex: 1;
  flex-direction: column;
  margin-left: var(--xf-space-5);
}

.name {
  font-size: 38rpx;
  color: var(--xf-text-inverse);
  font-weight: var(--xf-fw-semibold);
}

.phone {
  font-size: 24rpx;
  color: var(--xf-brand-light);
  margin-top: var(--xf-space-2);
}

.cert {
  font-size: 22rpx;
  color: var(--xf-text-inverse);
  background-color: var(--c-danger-active);
  margin-top: var(--xf-space-3);
  padding: 4rpx var(--xf-space-3);
  border-radius: var(--xf-radius-full);
}

.edit-btn {
  align-self: flex-start;
  font-size: 24rpx;
  color: var(--xf-text-inverse);
  border-width: 1rpx;
  border-color: var(--xf-text-inverse);
  border-radius: var(--xf-radius-full);
  padding: 6rpx var(--xf-space-3);
}

.stats {
  flex-direction: row;
  background-color: var(--bg-card);
  padding: var(--xf-space-5) 0;
}

.stat {
  flex: 1;
  flex-direction: column;
  align-items: center;
}

.num {
  font-size: 38rpx;
  color: var(--t-1);
  font-weight: var(--xf-fw-semibold);
}

.label {
  font-size: 24rpx;
  color: var(--t-3);
  margin-top: var(--xf-space-1);
}

.edit {
  margin: var(--xf-space-4);
  padding: var(--xf-space-4);
  background-color: var(--bg-card);
  border-radius: var(--xf-radius-md);
}

.ipt {
  height: 80rpx;
  border-bottom-width: 1rpx;
  border-bottom-color: var(--bd-2);
  font-size: 28rpx;
  color: var(--t-1);
  margin-bottom: var(--xf-space-3);
}

.ipt-placeholder {
  color: var(--t-3);
}

.sex-row {
  flex-direction: row;
  margin: var(--xf-space-3) 0;
}

.sex {
  font-size: 28rpx;
  color: var(--t-3);
  padding: var(--xf-space-1) var(--xf-space-6);
  border-width: 1rpx;
  border-color: var(--bd-1);
  border-radius: var(--xf-radius-full);
  margin-right: var(--xf-space-4);
}

.sex--active {
  color: var(--c-danger);
  border-color: var(--c-danger);
}

.save-btn {
  margin-top: var(--xf-space-2);
  text-align: center;
  font-size: 28rpx;
  color: var(--xf-text-inverse);
  background-color: var(--c-brand);
  border-radius: var(--xf-radius-full);
  padding: var(--xf-space-2) 0;
}

.list {
  margin: var(--xf-space-4);
  background-color: var(--bg-card);
  border-radius: var(--xf-radius-md);
  padding: var(--xf-space-2) var(--xf-space-4) var(--xf-space-4);
}

.list-header {
  flex-direction: row;
  align-items: center;
  padding: var(--xf-space-4) 0;
  border-bottom-width: 1rpx;
  border-bottom-color: var(--bd-2);
}

.list-title {
  flex: 1;
  font-size: 30rpx;
  color: var(--t-1);
  font-weight: var(--xf-fw-semibold);
}

.list-close {
  font-size: 24rpx;
  color: var(--t-3);
}

.list-item {
  flex-direction: row;
  padding: var(--xf-space-4) 0;
  border-bottom-width: 1rpx;
  border-bottom-color: var(--bd-2);
}

.item-main {
  flex: 1;
  flex-direction: column;
}

.item-title {
  font-size: 28rpx;
  color: var(--t-1);
  lines: 1;
  text-overflow: ellipsis;
}

.item-sub {
  font-size: 22rpx;
  color: var(--t-3);
  margin-top: var(--xf-space-1);
}

.empty {
  font-size: 26rpx;
  color: var(--t-3);
  text-align: center;
  padding: var(--xf-space-6) 0;
  width: 100%;
  text-align: center;
}
</style>
