<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：内容列表页（筛选工具 + 文章结果列表，支持搜索关键字回填）
-->
<template>
  <div class="content-page">
    <search-tool
      v-if="!searchText"
      :change-page="searchArticle"
      :channel-list="channelList"
    />
    <search-result
      ref="mySearchResult"
      :article-list="articleList"
      :host="host"
      :total="total"
      :change-page="searchArticle"
      :page-size="params.size"
      :delete-articles-by-id="deleteArticlesById"
      :up-or-down="upOrDown"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import SearchTool from './components/SearchTool.vue'
import SearchResult from './components/SearchResult.vue'
import { deleteArticles, searchArticle as searchArticleApi, upDownArticle } from '@/api/content'
import { getChannels as getChannelsApi } from '@/api/publish'
import type { ArticleItem, ChannelItem } from '@/types/api'

const route = useRoute()

const channelList = ref<ChannelItem[]>([])
const articleList = ref<ArticleItem[]>([])
const total = ref(0)
const host = ref('')
const searchText = ref<string | null>(null)
// 查询参数：分页时在查询条件基础上翻页
const params = reactive({
  page: 1,
  size: 10
})
const tempParams = ref<Record<string, unknown>>({})

onMounted(() => {
  // 从路由中查找关键字参数
  const { searchText: routeSearchText } = route.query
  searchText.value = routeSearchText ? String(routeSearchText) : null
  getChannels() // 拉取频道列表数据
  // 有搜索关键字直接搜索，否则拉默认列表
  searchArticle()
})

/** 搜索 / 查询文章 */
async function searchArticle(newParams?: Record<string, unknown>): Promise<void> {
  tempParams.value = newParams ?? {}
  const result = await searchArticleApi({
    ...params,
    key_word: searchText.value,
    ...tempParams.value
  })
  // 查询条件变化后，分页器页码重置为 1
  mySearchResult.value?.resetPage()
  host.value = result.host ?? ''
  total.value = result.total ?? 0
  articleList.value = result.data ?? []
}

/** 根据 id 删除文章 */
async function deleteArticlesById(id: string | number): Promise<void> {
  const temp = await deleteArticles(id)
  if (temp.code === 0) {
    ElMessage({ type: 'success', message: '删除成功!' })
    searchArticle()
  } else {
    ElMessage({ type: 'error', message: temp.error_message || '删除失败' })
  }
}

/** 上下架 */
async function upOrDown(id: string | number, enable: number): Promise<void> {
  const temp = await upDownArticle({ id, enable })
  if (temp.code === 0) {
    ElMessage({ type: 'success', message: '操作成功!' })
    searchArticle()
  } else {
    ElMessage({ type: 'error', message: temp.error_message || '操作失败' })
  }
}

/** 拉取频道数据 */
async function getChannels(): Promise<void> {
  const result = await getChannelsApi()
  channelList.value = result.data ?? []
}

const mySearchResult = ref<InstanceType<typeof SearchResult> | null>(null)
</script>
