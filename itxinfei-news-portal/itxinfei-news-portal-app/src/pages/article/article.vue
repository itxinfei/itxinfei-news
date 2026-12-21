<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：文章详情页，对齐源项目 pages/article/index.vue。
  weex scroller → uni-app scroll-view；wxc-button → ActionButton；eval 解析改 JSON.parse
-->
<template>
  <view class="xf-app art-page">
    <view class="art-top"><ArticleTopBar :text="title" /></view>
    <scroll-view
      class="scroller"
      scroll-y
      :show-scrollbar="true"
      @scroll="onScroll"
    >
      <text class="title">{{ title }}</text>
      <view class="info">
        <image class="head" :src="authorAvatar" mode="aspectFill" />
        <view class="more">
          <text class="author">{{ source }}</text>
          <text class="time">{{ formatDate(date) }}</text>
        </view>
        <view class="empty" />
        <view class="follow-btn" @click="follow">{{ relation.isfollow ? '取消关注' : '+ 关注' }}</view>
      </view>
      <view class="content">
        <template v-for="(item, idx) in content" :key="idx">
          <text v-if="item.type === 'text'" class="text" :style="getStyle(item.style)">{{ item.value }}</text>
          <image v-else class="image" :src="item.value" mode="widthFix" />
        </template>
      </view>
      <view class="tools">
        <ActionButton text="点赞" :icon="icon.like" :active="relation.islike" active-text="取消赞" @on-click="like" />
        <ActionButton text="不喜欢" :icon="icon.unlike" :active="relation.isunlike" @on-click="unlike" />
        <ActionButton text="评论" :icon="icon.comment" @on-click="openComment" />
      </view>
      <view v-if="related.length > 0" class="related">
        <text class="related-title">相关推荐</text>
        <view v-for="item in related" :key="item.id" class="related-item" @click="openRelated(item)">
          <view class="related-info">
            <text class="related-article-title">{{ item.title }}</text>
            <view class="related-meta">
              <text class="related-author">{{ item.source }}</text>
              <text class="related-comment">{{ item.comment }} 评论</text>
            </view>
          </view>
          <image v-if="firstImage(item.image)" class="related-image" :src="firstImage(item.image)!" mode="aspectFill" />
        </view>
      </view>
    </scroll-view>
    <view class="art-bottom">
      <ArticleBottomBar
        :collection="relation.iscollection"
        :forward="isforward"
        @click-collection="collection"
        @click-forward="forward"
      />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { onLoad, onUnload } from '@dcloudio/uni-app'
import ArticleTopBar from '@/components/ArticleTopBar.vue'
import ArticleBottomBar from '@/components/ArticleBottomBar.vue'
import ActionButton from '@/components/ActionButton.vue'
import { articleApi } from '@/api'
import {
  loadinfo,
  loadbehavior,
  like as apiLike,
  articleUnlike as apiUnlike,
  read,
  collection as apiCollection,
  forward as apiForward,
  share as apiShare,
  follow as apiFollow,
} from '@/api'
import { format13 } from '@/utils/date'
import type { ArticleContentBlock, ArticleItem, ArticleRelation } from '@/api'

const articleId = ref('')
const title = ref('')
const date = ref(0)
const source = ref('')
const authorId = ref('')
const authorAvatar = ref('https://p3.pstatp.com/thumb/1480/7186611868')

const content = ref<ArticleContentBlock[]>([])
const related = ref<ArticleItem[]>([])
const relation = reactive<ArticleRelation>({
  islike: false,
  isunlike: false,
  iscollection: false,
  isfollow: false,
  isforward: false,
})
const isforward = ref(false)
const contentHeight = ref(0)

const icon = {
  like: '',
  unlike: '',
  wechat: '',
  friend: '',
  comment: '',
}

const time = reactive({
  timer: null as ReturnType<typeof setInterval> | null,
  timerStep: 100,
  readDuration: 0,
  percentage: 0,
  loadDuration: 0,
  loadOff: true,
})

onLoad((options) => {
  articleId.value = options?.id || ''
  title.value = options?.title || ''
  date.value = Number(options?.date || 0)
  source.value = options?.source || ''
  authorId.value = options?.authorId || ''
  loadInfo()
  loadBehavior()
  // 阅读时长计时
  time.timer = setInterval(() => {
    time.readDuration += time.timerStep
    if (time.loadOff) time.loadDuration += time.timerStep
  }, time.timerStep)
})

onUnload(() => {
  if (time.timer) clearInterval(time.timer)
  reportRead()
})

/** 加载详情 */
function loadInfo(): void {
  loadinfo(articleId.value)
    .then((d) => {
      if (d.code === 0) {
        const data = d.data
        if (data.content && data.content.content) {
          try {
            content.value = JSON.parse(data.content.content) as ArticleContentBlock[]
          } catch {
            content.value = []
          }
          time.loadOff = false
        } else {
          uni.showToast({ title: '文章已被删除', icon: 'none', duration: 3000 })
        }
        if (data.author) {
          if (data.author.avatar) authorAvatar.value = data.author.avatar
          if (data.author.name) source.value = data.author.name
        }
        related.value = data.relatedArticles || []
        measureContent()
      } else {
        uni.showToast({ title: d.error_message || '加载失败', icon: 'none', duration: 3000 })
      }
    })
    .catch((e) => {
      console.error('[article] loadInfo error', e)
    })
}

/** 加载关系 */
function loadBehavior(): void {
  loadbehavior(articleId.value, authorId.value)
    .then((d) => {
      if (d.code === 0 && d.data) {
        Object.assign(relation, d.data)
      } else {
        uni.showToast({ title: d.error_message || '加载失败', icon: 'none', duration: 3000 })
      }
    })
    .catch((e) => {
      console.error('[article] loadBehavior error', e)
    })
}

/** 测量内容高度（用于阅读比例） */
function measureContent(): void {
  uni.createSelectorQuery()
    .select('.content')
    .boundingClientRect((rect) => {
      if (rect) contentHeight.value = rect.height
    })
    .exec()
}

/** 滚动 → 计算阅读比例 */
function onScroll(e: { detail: { scrollTop: number } }): void {
  const y = e.detail.scrollTop
  if (contentHeight.value > 0) {
    time.percentage = Math.max(Math.round((y * 100) / contentHeight.value), time.percentage)
  }
}

/** 点赞 */
function like(): void {
  apiLike({ articleId: articleId.value, operation: relation.islike ? 1 : 0 })
    .then((d) => {
      if (d.code === 0) relation.islike = !relation.islike
      else uni.showToast({ title: d.error_message || '操作失败', icon: 'none', duration: 3000 })
    })
    .catch((e) => console.error('[article] like error', e))
}

/** 不喜欢 */
function unlike(): void {
  apiUnlike({ articleId: articleId.value, type: relation.isunlike ? 1 : 0 })
    .then((d) => {
      if (d.code === 0) relation.isunlike = !relation.isunlike
      else uni.showToast({ title: d.error_message || '操作失败', icon: 'none', duration: 3000 })
    })
    .catch((e) => console.error('[article] unlike error', e))
}

/** 分享 */
function share(type: number): void {
  apiShare({ articleId: articleId.value, type })
    .then((d) => {
      if (d.code === 0) uni.showToast({ title: '分享成功', icon: 'none', duration: 3000 })
      else uni.showToast({ title: d.error_message || '分享失败', icon: 'none', duration: 3000 })
    })
    .catch((e) => console.error('[article] share error', e))
}

/** 收藏 */
function collection(): void {
  apiCollection({ articleId: articleId.value, publishedTime: date.value, operation: relation.iscollection ? 1 : 0 })
    .then((d) => {
      if (d.code === 0) relation.iscollection = !relation.iscollection
      else uni.showToast({ title: d.error_message || '操作失败', icon: 'none', duration: 3000 })
    })
    .catch((e) => console.error('[article] collection error', e))
}

/** 转发 */
function forward(): void {
  apiForward({ articleId: articleId.value })
    .then(() => {
      isforward.value = !isforward.value
    })
    .catch((e) => console.error('[article] forward error', e))
}

/** 关注 */
function follow(): void {
  apiFollow({ articleId: articleId.value, authorId: authorId.value, operation: relation.isfollow ? 1 : 0 })
    .then((d) => {
      if (d.code === 0) {
        relation.isfollow = !relation.isfollow
        uni.showToast({ title: relation.isfollow ? '成功关注' : '成功取消关注', icon: 'none', duration: 3000 })
      } else {
        uni.showToast({ title: d.error_message || '操作失败', icon: 'none', duration: 3000 })
      }
    })
    .catch((e) => console.error('[article] follow error', e))
}

/** 评论页 */
function openComment(): void {
  uni.navigateTo({ url: `/pages/comment/comment?id=${encodeURIComponent(articleId.value)}` })
}

/** 上报阅读行为 */
function reportRead(): void {
  read({
    articleId: articleId.value,
    readDuration: time.readDuration,
    percentage: time.percentage,
    loadDuration: time.loadDuration,
  })
}

/** 解析多图字符串，取第一张 */
function firstImage(images: string): string | null {
  if (!images) return null
  const ims = images.replace(/[\[\]]/gi, '').split(',')
  return ims.length > 0 ? ims[0] : null
}

/** 点击相关推荐跳详情 */
function openRelated(item: ArticleItem): void {
  const ims = item.image || []
  const query = [
    `id=${encodeURIComponent(item.id)}`,
    `title=${encodeURIComponent(item.title)}`,
    `comment=${item.comment}`,
    `authorId=${encodeURIComponent(item.authorId)}`,
    `source=${encodeURIComponent(item.source)}`,
    `date=${item.date}`,
    `type=${ims.length === 2 ? 1 : ims.length}`,
    `image=${encodeURIComponent(ims.join(','))}`,
    `icon=${encodeURIComponent(item.icon)}`,
  ].join('&')
  uni.navigateTo({ url: `/pages/article/article?${query}` })
}

/** 毫秒时间戳 → yyyy-MM-dd */
function formatDate(t: number): string {
  return format13(t)
}

/** 安全解析后端样式串（替代源项目 eval） */
function getStyle(style: string | Record<string, string> | undefined): Record<string, string> {
  if (!style) return {}
  if (typeof style === 'object') return style
  const obj: Record<string, string> = {}
  for (const seg of style.split(';')) {
    const idx = seg.indexOf(':')
    if (idx > -1) {
      const k = seg.substring(0, idx).trim()
      const v = seg.substring(idx + 1).trim()
      if (k) obj[k] = v
    }
  }
  return obj
}

void articleApi
</script>

<style lang="scss" scoped>
.art-page {
  flex-direction: column;
}

.art-top {
  flex: none;
  width: 750rpx;
}

.scroller {
  flex: 1;
  min-height: 0;
  flex-direction: column;
  width: 750rpx;
  padding: 0 var(--xf-space-4);
}

.title {
  font-size: 48rpx;
  font-weight: var(--xf-fw-semibold);
  margin: var(--xf-space-2) 0;
  color: var(--t-1);
}

.info {
  margin-top: var(--xf-space-4);
  line-height: 48rpx;
  align-items: center;
  flex-direction: row;
}

.head {
  width: 48rpx;
  height: 48rpx;
  border-radius: var(--xf-radius-full);
}

.more {
  flex-direction: column;
}

.author {
  font-size: 25rpx;
  color: var(--t-1);
  margin-left: var(--xf-space-3);
}

.time {
  font-size: 21rpx;
  color: var(--t-3);
  margin-left: var(--xf-space-3);
}

.empty {
  flex: 1;
}

.follow-btn {
  font-size: 24rpx;
  color: var(--c-brand);
  border-width: 1rpx;
  border-color: var(--c-brand);
  border-radius: var(--xf-radius-full);
  padding: 6rpx var(--xf-space-3);
  margin-left: var(--xf-space-3);
}

.content {
  flex-direction: column;
  font-size: 30rpx;
  justify-content: flex-start;
  margin-top: var(--xf-space-4);
  color: var(--t-1);
  word-wrap: break-word;
  text-align: justify;
}

.text {
  margin: var(--xf-space-3) 0;
}

.image {
  display: inline-block;
  margin: var(--xf-space-3) 0;
  border-radius: var(--xf-radius-sm);
  width: 710rpx;
}

.tools {
  margin: var(--xf-space-4) 0 var(--xf-space-6);
  flex-direction: row;
  height: 60rpx;
  justify-content: center;
}

.related {
  flex-direction: column;
  margin-bottom: var(--xf-space-6);
}

.related-title {
  font-size: 30rpx;
  font-weight: var(--xf-fw-semibold);
  color: var(--t-1);
  margin: var(--xf-space-2) 0 var(--xf-space-4);
}

.related-item {
  flex-direction: row;
  align-items: center;
  padding: var(--xf-space-3) 0;
  border-bottom-width: 1rpx;
  border-bottom-color: var(--bd-2);
}

.related-info {
  flex: 1;
  flex-direction: column;
  margin-right: var(--xf-space-3);
}

.related-article-title {
  font-size: 28rpx;
  color: var(--t-1);
  lines: 2;
  text-overflow: ellipsis;
}

.related-meta {
  flex-direction: row;
  margin-top: var(--xf-space-2);
}

.related-author {
  font-size: 22rpx;
  color: var(--t-3);
  margin-right: var(--xf-space-4);
}

.related-comment {
  font-size: 22rpx;
  color: var(--t-3);
}

.related-image {
  width: 200rpx;
  height: 130rpx;
  border-radius: var(--xf-radius-sm);
}

.art-bottom {
  flex: none;
  width: 750rpx;
}
</style>
