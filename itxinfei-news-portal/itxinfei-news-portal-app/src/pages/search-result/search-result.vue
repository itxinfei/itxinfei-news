<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：搜索结果页，对齐源项目 pages/search_result/index.vue。
  weex wxc-tab-page/list/cell/loading → uni-app TabPage + scroll-view
-->
<template>
  <view class="xf-app">
    <view class="top-body"><SearchResultTopBar :value="keyword" placeholder="请输入..." @on-submit="onSubmit" /></view>
    <view class="content-body">
      <TabPage :tab-titles="searchResultConfig.tabTitles" :initial="0" @tab-change="onTabChange">
        <template v-for="(list, i) in tabList" #[`page-${i}`]>
          <scroll-view
            class="list-scroll"
            scroll-y
            @scrolltolower="loadmore"
          >
            <view
              v-for="item in list"
              :key="item.id"
              class="cell"
              @click="openArticle(item)"
            >
              <ArticleCell0 v-if="item.type === 0" :data="item" />
              <ArticleCell1 v-if="item.type === 1" :data="item" />
              <ArticleCell3 v-if="item.type === 2 || item.type === 3" :data="item" />
            </view>
            <view v-if="list.length === 0" class="xf-empty">
              <text class="xf-empty__text">暂无内容</text>
            </view>
            <view v-if="showmore" class="loading">
              <text class="loading-text">{{ lang.load_more_text }}</text>
            </view>
          </scroll-view>
        </template>
      </TabPage>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import SearchResultTopBar from '@/components/SearchResultTopBar.vue'
import TabPage from '@/components/TabPage.vue'
import ArticleCell0 from '@/components/ArticleCell0.vue'
import ArticleCell1 from '@/components/ArticleCell1.vue'
import ArticleCell3 from '@/components/ArticleCell3.vue'
import { searchResultConfig } from '@/config/searchResult'
import lang from '@/lang/zh'
import { searchResultApi, article_search } from '@/api'
import type { ArticleItem } from '@/api'

/** 后端返回的原始文章对象（transfer 前未转换的形态） */
type RawArticle = Record<string, unknown>

const keyword = ref('')
const tabList = ref<ArticleItem[][]>(searchResultConfig.tabTitles.map(() => []))
const showmore = ref(true)

const params = reactive({
  tag: '__all__',
  keyword: '',
  pageNum: 1,
  pageSize: 20,
  index: 0,
})

onLoad((options) => {
  keyword.value = options?.keyword || ''
  params.keyword = keyword.value
  load()
})

/** 上拉加载更多 */
function loadmore(): void {
  if (showmore.value) return
  showmore.value = true
  params.pageNum += 1
  load()
}

/** 加载数据 */
function load(): void {
  article_search({ keyword: params.keyword, pageNum: params.pageNum, tag: params.tag })
    .then((d) => {
      transfer(d.data || [])
    })
    .catch((e) => {
      console.error('[search-result] load error', e)
      showmore.value = false
    })
}

/** 列表数据转换成视图模型 */
function transfer(data: RawArticle[]): void {
  if (data.length === 0) {
    showmore.value = false
    uni.showToast({ title: '没有数据了...', icon: 'none', duration: 3000 })
    return
  }
  const arr: ArticleItem[] = []
  for (const raw of data) {
    const ims: string[] = raw.images ? String(raw.images).replace(/[\[\]]/gi, '').split(',') : []
    arr.push({
      id: String(raw.id),
      title: String(raw.title || ''),
      comment: (raw.comment as number | string) ?? 0,
      authorId: String(raw.author_id ?? ''),
      source: String(raw.author_name || ''),
      date: Number(raw.publish_time || 0),
      type: ims.length,
      image: ims,
      icon: '',
    })
  }
  const newList = searchResultConfig.tabTitles.map(() => [] as ArticleItem[])
  if (params.pageNum !== 1) {
    newList[params.index] = tabList.value[params.index].concat(arr)
  } else {
    newList[params.index] = arr.concat(tabList.value[params.index])
  }
  tabList.value = newList
  showmore.value = false
}

/** 频道切换 */
function onTabChange(page: number): void {
  params.pageNum = 1
  params.index = page
  params.tag = String(searchResultConfig.tabTitles[page].id)
  if (tabList.value[page].length === 0) {
    load()
  }
}

/** 顶部提交：更新关键字重载 */
function onSubmit(val: string): void {
  keyword.value = val
  params.keyword = val
  tabList.value = searchResultConfig.tabTitles.map(() => [] as ArticleItem[])
  params.pageNum = 1
  load()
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

void searchResultApi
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
