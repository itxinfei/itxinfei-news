<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：主页信息流，对齐源项目 pages/home/index.vue。
  weex wxc-tab-page/list/cell/refresh/loading → uni-app TabPage + scroll-view（refresher + scrolltolower）
-->
<template>
  <view class="xf-app">
    <view class="top-body"><HomeBar /></view>
    <view class="content-body">
      <TabPage :tab-titles="homeConfig.tabTitles" :initial="1" @tab-change="onTabChange">
        <template v-for="(list, i) in tabList" #[`page-${i}`]="{ index: tabIdx }">
          <scroll-view
            class="list-scroll"
            scroll-y
            refresher-enabled
            :refresher-triggered="shownew"
            @refresherrefresh="loadnew"
            @scrolltolower="loadmore"
          >
            <view
              v-for="item in list"
              :key="item.id"
              class="cell"
              @longpress="dislike(item)"
              @click="openArticle(item)"
            >
              <ArticleCell0 v-if="item.type === 0" :data="item" />
              <ArticleCell1 v-if="item.type === 1" :data="item" />
              <ArticleCell3 v-if="item.type === 2 || item.type === 3" :data="item" />
            </view>
            <view v-if="list.length === 0 && !shownew" class="xf-empty">
              <text class="xf-empty__text">暂无内容</text>
            </view>
            <view v-if="showmore" class="loading">
              <text class="loading-text">{{ lang.load_more_text }}</text>
            </view>
            <view v-if="!showmore && list.length > 0" class="loading">
              <text class="loading-text">{{ lang.load_more_text }}</text>
            </view>
          </scroll-view>
        </template>
      </TabPage>
    </view>
    <TabBar active="home" />
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, onUnmounted } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import HomeBar from '@/components/HomeBar.vue'
import TabPage from '@/components/TabPage.vue'
import TabBar from '@/components/TabBar.vue'
import ArticleCell0 from '@/components/ArticleCell0.vue'
import ArticleCell1 from '@/components/ArticleCell1.vue'
import ArticleCell3 from '@/components/ArticleCell3.vue'
import { homeConfig } from '@/config/home'
import lang from '@/lang/zh'
import { homeApi, loaddata, saveShowBehavior, unlike } from '@/api'
import type { ArticleItem } from '@/api'
import type { LoadDir } from '@/api'

/** 后端返回的原始文章对象（transfer 前未转换的形态） */
type RawArticle = Record<string, unknown>

const tabList = ref<ArticleItem[][]>(homeConfig.tabTitles.map(() => []))
const shownew = ref(true)
const showmore = ref(false)

const params = reactive({
  loaddir: 1 as LoadDir,
  index: 1,
  tag: '__all__',
  size: 10,
  max_behot_time: 0,
  min_behot_time: 20000000000000,
})

/** 已展示行为记录表（迁移期：列表加载即视为展示，由 5s 定时器批量上报） */
const ashow = reactive<Record<string, boolean>>({})
let timer: ReturnType<typeof setInterval> | null = null

onLoad(() => {
  // 首屏激活「推荐」频道（index=1），与源项目 mounted setPage(1) 一致
  params.index = 1
  params.tag = '__all__'
  load()
  // 每 5 秒批量上报展现行为
  timer = setInterval(() => {
    void saveShowBehavior({ ...ashow }).then((ids) => {
      for (const it of ids) ashow[it.id] = false
    })
  }, 5000)
})

onShow(() => {
  // 切回主页时无需重载，保持滚动位置
})

onUnmount(() => {
  if (timer) clearInterval(timer)
})

/** 标记文章已展示 */
function show(id: string): void {
  if (ashow[id] === undefined) ashow[id] = true
}

/** 上拉加载更多 */
function loadmore(): void {
  if (showmore.value) return
  showmore.value = true
  params.loaddir = 2
  load()
}

/** 下拉刷新最新 */
function loadnew(): void {
  shownew.value = true
  params.loaddir = 0
  load()
}

/** 加载数据 */
function load(): void {
  loaddata(params)
    .then((d) => {
      transfer(d.data || [])
    })
    .catch((e) => {
      console.error('[home] load error', e)
      shownew.value = false
      showmore.value = false
    })
}

/** 列表数据转换成视图模型 */
function transfer(data: RawArticle[]): void {
  if (data.length === 0) {
    showmore.value = false
    shownew.value = false
    uni.showToast({ title: '没有数据了...', icon: 'none', duration: 3000 })
    return
  }
  const arr: ArticleItem[] = []
  for (const raw of data) {
    const ims: string[] = raw.images ? String(raw.images).replace(/[\[\]]/gi, '').split(',') : []
    const item: ArticleItem = {
      id: String(raw.id),
      title: String(raw.title || ''),
      comment: (raw.comment as number | string) ?? 0,
      authorId: String(raw.author_id ?? ''),
      source: String(raw.author_name || ''),
      date: Number(raw.publish_time || 0),
      type: ims.length === 2 ? 1 : ims.length,
      image: ims,
      icon: '',
    }
    const time = Number(raw.publish_time || 0)
    if (params.max_behot_time < time) params.max_behot_time = time
    if (params.min_behot_time > time) params.min_behot_time = time
    arr.push(item)
    show(item.id)
  }
  const newList = homeConfig.tabTitles.map(() => [] as ArticleItem[])
  if (params.loaddir !== 0) {
    newList[params.index] = tabList.value[params.index].concat(arr)
  } else {
    newList[params.index] = arr.concat(tabList.value[params.index])
  }
  tabList.value = newList
  showmore.value = false
  shownew.value = false
}

/** 频道切换 */
function onTabChange(page: number): void {
  params.loaddir = 1
  params.index = page
  params.tag = String(homeConfig.tabTitles[page].id)
  params.max_behot_time = 0
  params.min_behot_time = 20000000000000
  shownew.value = true
  // 该频道已有数据则不重复请求
  if (tabList.value[page].length === 0) {
    load()
  } else {
    shownew.value = false
  }
}

/** 长按：不感兴趣（APP-F18） */
function dislike(item: ArticleItem): void {
  uni.showModal({
    content: '减少此类内容？',
    confirmText: '不感兴趣',
    cancelText: '取消',
    success: (res) => {
      if (!res.confirm) return
      unlike({ articleId: item.id, type: 0 })
        .then((d) => {
          if (d.code === 0) {
            const list = tabList.value[params.index]
            const idx = list.findIndex((it) => it.id === item.id)
            if (idx > -1) list.splice(idx, 1)
            uni.showToast({ title: '已减少此类推荐', icon: 'none', duration: 3000 })
          } else {
            uni.showToast({ title: d.error_message || '操作失败', icon: 'none', duration: 3000 })
          }
        })
        .catch((e) => {
          console.error('[home] unlike error', e)
        })
    },
  })
}

/** 点击文章 → 跳详情 */
function openArticle(item: ArticleItem): void {
  const query = [
    `id=${encodeURIComponent(item.id)}`,
    `title=${encodeURIComponent(item.title)}`,
    `comment=${item.comment}`,
    `authorId=${encodeURIComponent(item.authorId)}`,
    `source=${encodeURIComponent(item.source)}`,
    `date=${item.date}`,
    `type=${item.type}`,
    `image=${encodeURIComponent(item.image.join(','))}`,
    `icon=${encodeURIComponent(item.icon)}`,
  ].join('&')
  uni.navigateTo({ url: `/pages/article/article?${query}` })
}

// 保留 homeApi 引用，便于后续扩展
void homeApi
</script>

<style lang="scss" scoped>
.top-body {
  flex: none;
  width: 750rpx;
}

.content-body {
  flex: 1;
  min-height: 0;
  flex-direction: column;
}

.list-scroll {
  flex: 1;
  min-height: 0;
  width: 750rpx;
  background-color: var(--bg-card);
}

.cell {
  background-color: var(--bg-card);
}

.loading {
  flex-direction: row;
  justify-content: center;
  align-items: center;
  width: 750rpx;
  height: 100rpx;
}

.loading-text {
  font-size: 28rpx;
  color: var(--t-3);
}
</style>
