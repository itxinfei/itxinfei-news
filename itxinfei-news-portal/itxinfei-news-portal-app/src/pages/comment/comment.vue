<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：评论页，对齐源项目 pages/comment/index.vue。
  weex scroller/input → uni-app scroll-view/input；modal → uni.showToast/showModal
-->
<template>
  <view class="xf-app comment-page">
    <view class="topbar">
      <text class="back" @click="goBack"></text>
      <text class="title">评论</text>
      <text class="count">{{ comments.length }}</text>
    </view>
    <scroll-view class="scroller" scroll-y :show-scrollbar="true">
      <view v-for="c in comments" :key="c.id" class="comment-item">
        <view class="c-main">
          <text class="c-author">{{ c.author_name || '匿名' }}</text>
          <text class="c-content">{{ c.content }}</text>
          <view class="c-tools">
            <text class="c-time">{{ c.created_time || '' }}</text>
            <text class="c-like" @click="like(c)">赞 {{ c.likes || 0 }}</text>
            <text class="c-reply-btn" @click="toggleReplies(c)">回复{{ c.reply ? `(${c.reply})` : '' }}</text>
          </view>
        </view>
        <view v-if="c.showReplies" class="replies">
          <view v-for="r in c.replies" :key="r.id" class="reply-item">
            <text class="r-author">{{ r.author_name || '匿名' }}</text>
            <text class="r-content">{{ r.content }}</text>
          </view>
          <text v-if="!c.replies || c.replies.length === 0" class="no-reply">暂无回复</text>
        </view>
        <view v-if="c.replying" class="reply-box">
          <input
            class="ipt"
            :value="c.draft || ''"
            placeholder="回复 @"
            placeholder-class="ipt-placeholder"
            @input="onReplyDraft(c, $event)"
          />
          <text class="send" @click="sendReply(c)">发送</text>
        </view>
      </view>
      <text v-if="comments.length === 0" class="empty">还没有评论，来抢沙发</text>
    </scroll-view>
    <view class="bottom">
      <input
        class="ipt"
        :value="draft"
        placeholder="写评论..."
        placeholder-class="ipt-placeholder"
        @input="onDraft"
      />
      <text class="send" @click="send">发布</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { commentApi, list, create, commentLike as apiLike, reply, replyList } from '@/api'
import { useAuthStore } from '@/store/auth'
import type { Comment } from '@/api'

const auth = useAuthStore()
const articleId = ref('')
const comments = ref<Comment[]>([])
const draft = ref('')

onLoad((options) => {
  articleId.value = options?.id || ''
  load()
})

/** 加载评论列表 */
function load(): void {
  list(articleId.value)
    .then((d) => {
      if (d.code === 0) {
        comments.value = (d.data || []).map((c) => ({
          ...c,
          replies: [],
          showReplies: false,
          replying: false,
          draft: '',
          liked: false,
        }))
      } else {
        uni.showToast({ title: d.error_message || '评论加载失败', icon: 'none', duration: 3000 })
      }
    })
    .catch((e) => console.error('[comment] load error', e))
}

/** 登录守卫：未登录跳登录页 */
function requireLogin(): Promise<boolean> {
  if (auth.isLoggedIn()) return Promise.resolve(true)
  uni.navigateTo({ url: '/pages/login/login' })
  return Promise.resolve(false)
}

function onDraft(e: { detail: { value: string } }): void {
  draft.value = e.detail.value
}

function onReplyDraft(c: Comment, e: { detail: { value: string } }): void {
  c.draft = e.detail.value
}

/** 发表评论 */
function send(): void {
  void requireLogin().then((ok) => {
    if (!ok) return
    const content = (draft.value || '').trim()
    if (!content) {
      uni.showToast({ title: '评论内容不能为空', icon: 'none', duration: 3000 })
      return
    }
    create({ entry_id: articleId.value, content })
      .then((d) => {
        if (d.code === 0) {
          draft.value = ''
          uni.showToast({ title: '发表成功', icon: 'none', duration: 3000 })
          load()
        } else {
          uni.showToast({ title: d.error_message || '发表失败', icon: 'none', duration: 3000 })
        }
      })
      .catch((e) => console.error('[comment] send error', e))
  })
}

/** 评论点赞 */
function like(c: Comment): void {
  if (c.liked) {
    uni.showToast({ title: '已点过赞', icon: 'none', duration: 2000 })
    return
  }
  apiLike({ id: c.id })
    .then((d) => {
      if (d.code === 0) {
        c.liked = true
        c.likes = (c.likes || 0) + 1
      } else {
        uni.showToast({ title: d.error_message || '点赞失败', icon: 'none', duration: 3000 })
      }
    })
    .catch((e) => console.error('[comment] like error', e))
}

/** 展开/收起回复 */
function toggleReplies(c: Comment): void {
  c.showReplies = !c.showReplies
  if (c.showReplies && (!c.replies || c.replies.length === 0)) {
    replyList(c.id)
      .then((d) => {
        if (d.code === 0) c.replies = d.data || []
      })
      .catch((e) => console.error('[comment] replyList error', e))
  }
  if (c.showReplies) c.replying = true
}

/** 发送回复 */
function sendReply(c: Comment): void {
  void requireLogin().then((ok) => {
    if (!ok) return
    const content = (c.draft || '').trim()
    if (!content) {
      uni.showToast({ title: '回复内容不能为空', icon: 'none', duration: 3000 })
      return
    }
    reply({ comment_id: c.id, content })
      .then((d) => {
        if (d.code === 0) {
          c.draft = ''
          c.replying = false
          uni.showToast({ title: '回复成功', icon: 'none', duration: 3000 })
          load()
        } else {
          uni.showToast({ title: d.error_message || '回复失败', icon: 'none', duration: 3000 })
        }
      })
      .catch((e) => console.error('[comment] sendReply error', e))
  })
}

function goBack(): void {
  uni.navigateBack({ fail: () => uni.reLaunch({ url: '/pages/home/home' }) })
}

void commentApi
</script>

<style lang="scss" scoped>
.comment-page {
  flex-direction: column;
}

.topbar {
  flex: none;
  height: 90rpx;
  flex-direction: row;
  align-items: center;
  padding: 0 var(--xf-space-4);
  background-color: var(--bg-card);
  border-bottom-width: 1rpx;
  border-bottom-color: var(--bd-2);
}

.back {
  font-family: 'fontawesome';
  font-size: 44rpx;
  color: var(--t-1);
  width: 80rpx;
  text-align: center;
}

.title {
  flex: 1;
  font-size: 34rpx;
  color: var(--t-1);
  font-weight: var(--xf-fw-semibold);
  text-align: center;
}

.count {
  font-size: 26rpx;
  color: var(--t-3);
  width: 80rpx;
  text-align: right;
}

.scroller {
  flex: 1;
  min-height: 0;
  width: 750rpx;
  background-color: var(--bg-body);
}

.comment-item {
  background-color: var(--bg-card);
  margin-bottom: var(--xf-space-2);
  padding: var(--xf-space-4);
}

.c-author {
  font-size: 26rpx;
  color: var(--t-3);
}

.c-content {
  font-size: 30rpx;
  color: var(--t-1);
  margin-top: var(--xf-space-2);
}

.c-tools {
  flex-direction: row;
  align-items: center;
  margin-top: var(--xf-space-3);
}

.c-time {
  font-size: 22rpx;
  color: var(--t-3);
  flex: 1;
}

.c-like {
  font-size: 24rpx;
  color: var(--t-3);
  margin-right: var(--xf-space-6);
}

.c-reply-btn {
  font-size: 24rpx;
  color: var(--c-brand);
}

.replies {
  margin-top: var(--xf-space-3);
  padding: var(--xf-space-3);
  background-color: var(--bg-soft);
  border-radius: var(--xf-radius-md);
}

.reply-item {
  flex-direction: row;
  margin-bottom: var(--xf-space-2);
}

.r-author {
  font-size: 24rpx;
  color: var(--c-brand);
  margin-right: var(--xf-space-2);
}

.r-content {
  font-size: 26rpx;
  color: var(--t-1);
  flex: 1;
}

.no-reply {
  font-size: 24rpx;
  color: var(--t-3);
}

.reply-box {
  flex-direction: row;
  align-items: center;
  margin-top: var(--xf-space-3);
}

.bottom {
  flex: none;
  height: 100rpx;
  flex-direction: row;
  align-items: center;
  padding: 0 var(--xf-space-4);
  background-color: var(--bg-card);
  border-top-width: 1rpx;
  border-top-color: var(--bd-2);
}

.ipt {
  flex: 1;
  height: 70rpx;
  background-color: var(--bg-soft);
  border-radius: var(--xf-radius-full);
  padding-left: var(--xf-space-5);
  font-size: 26rpx;
  color: var(--t-1);
  margin-right: var(--xf-space-4);
}

.ipt-placeholder {
  color: var(--t-3);
}

.send {
  font-size: 28rpx;
  color: var(--xf-text-inverse);
  background-color: var(--c-danger);
  padding: var(--xf-space-3) var(--xf-space-6);
  border-radius: var(--xf-radius-full);
}

.empty {
  font-size: 26rpx;
  color: var(--t-3);
  text-align: center;
  padding: var(--xf-space-6) 0;
  width: 750rpx;
  text-align: center;
}
</style>
