<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：搜索页，对齐源项目 pages/search/index.vue。
  weex scroller → uni-app scroll-view；a 标签 → view + 点击
-->
<template>
  <view class="xf-app search-page">
    <view class="art-top"><SearchTopBar @on-input="onInput" @on-blur="onBlur" /></view>
    <view class="content-body">
      <scroll-view class="scroller" scroll-y :show-scrollbar="true">
        <SearchHistoryCell
          v-for="item in data.history"
          :key="item.id"
          :id="item.id"
          :title="item.keyword"
          @on-click-text="doSearch"
          @on-delete-history="onDeleteHistory"
        />
        <view class="all-search" @click="clearAllHistory">
          <text class="all-search-text">全部搜索记录</text>
        </view>
        <SectionTitle title="今日热点" :icon="icon.hot" />
        <view class="hot-body">
          <view v-for="(row, ri) in data.hot" :key="ri" class="item">
            <HotCell
              v-for="k in row"
              :key="k.hot_words"
              :title="k.hot_words"
              :type="k.type || ''"
              @on-click="doSearch"
            />
          </view>
        </view>
        <SectionTitle title="大家都在搜" :icon="icon.other" />
        <view class="hot-body">
          <view class="item">
            <HotCell title="长宁4.8级地震" tip="精" @on-click="doSearch" />
            <HotCell title="长宁4.8级地震" @on-click="doSearch" />
          </view>
          <view class="item">
            <HotCell title="长宁4.8级地震" tip="荐" @on-click="doSearch" />
            <HotCell title="长宁4.8级地震" @on-click="doSearch" />
          </view>
          <view class="item">
            <HotCell title="长宁4.8级地震" @on-click="doSearch" />
            <HotCell title="长宁4.8级地震" tip="热" @on-click="doSearch" />
          </view>
        </view>
      </scroll-view>
      <view v-if="showTip" class="art-tip">
        <SearchTip :data="data.tip" :search="data.keyword" @on-select="doSearch" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import SearchTopBar from '@/components/SearchTopBar.vue'
import SearchHistoryCell from '@/components/SearchHistoryCell.vue'
import SearchTip from '@/components/SearchTip.vue'
import HotCell from '@/components/HotCell.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import { searchApi, load_search_history, del_search, associate_search, load_hot_keywords } from '@/api'
import type { AssociateWord, HotKeyword, SearchHistory } from '@/api'

const icon = {
  hot: '',
  other: '',
}

const showTip = ref(false)
const data = reactive({
  keyword: '',
  history: [] as SearchHistory[],
  tip: [] as AssociateWord[],
  hot: [] as HotKeyword[][],
})

onLoad(() => {
  loadSearchHistory()
  loadHotKeywords()
})

/** 跳转搜索结果 */
function doSearch(val: string): void {
  uni.navigateTo({ url: `/pages/search-result/search-result?keyword=${encodeURIComponent(val)}` })
}

/** 加载搜索历史 */
function loadSearchHistory(): void {
  load_search_history()
    .then((d) => {
      if (d.code === 0) data.history = d.data || []
      else uni.showToast({ title: d.error_message || '加载失败', icon: 'none', duration: 3000 })
    })
    .catch((e) => console.error('[search] history error', e))
}

/** 删除搜索词 */
function onDeleteHistory(id: string): void {
  uni.showModal({
    content: '确认要删除吗？',
    success: (res) => {
      if (!res.confirm) return
      del_search(id)
        .then((d) => {
          if (d.code === 0) {
            uni.showToast({ title: '删除成功', icon: 'none', duration: 3000 })
            loadSearchHistory()
          } else {
            uni.showToast({ title: d.error_message || '删除失败', icon: 'none', duration: 3000 })
          }
        })
        .catch((e) => console.error('[search] del error', e))
    },
  })
}

/** 清空全部历史（复用删除逐个，源项目未实现，给提示） */
function clearAllHistory(): void {
  uni.showToast({ title: '该功能暂未实现', icon: 'none', duration: 3000 })
}

/** 输入联想 */
function onInput(val: string): void {
  associate_search(val)
    .then((d) => {
      if (d.code === 0) {
        data.keyword = val
        showTip.value = true
        data.tip = d.data || []
      }
    })
    .catch((e) => console.error('[search] associate error', e))
}

/** 加载热词（每 2 个一组） */
function loadHotKeywords(): void {
  load_hot_keywords()
    .then((d) => {
      if (d.code === 0) {
        const list = d.data || []
        const newData: HotKeyword[][] = []
        let temp: HotKeyword[] = []
        for (let i = 0; i < list.length; i++) {
          if (i > 0 && i % 2 === 0) {
            newData.push(temp)
            temp = []
          }
          temp.push(list[i])
        }
        if (temp.length > 0) newData.push(temp)
        data.hot = newData
      } else {
        uni.showToast({ title: d.error_message || '加载失败', icon: 'none', duration: 3000 })
      }
    })
    .catch((e) => console.error('[search] hot error', e))
}

/** 失焦关闭联想 */
function onBlur(): void {
  showTip.value = false
}

void searchApi
</script>

<style lang="scss" scoped>
.search-page {
  background-color: var(--bg-soft);
}

.art-top {
  flex: none;
  width: 750rpx;
}

.content-body {
  flex: 1;
  min-height: 0;
  position: relative;
  flex-direction: column;
}

.scroller {
  flex: 1;
  min-height: 0;
  flex-direction: column;
  width: 750rpx;
}

.all-search {
  font-size: 36rpx;
  align-items: center;
  padding: var(--xf-space-3) var(--xf-space-4);
  background-color: var(--bg-card);
}

.all-search-text {
  color: var(--t-3);
}

.item {
  flex-direction: row;
}

.hot-body {
  background-color: var(--bg-card);
}

.art-tip {
  position: absolute;
  top: 90rpx;
  left: 0;
  width: 750rpx;
  z-index: var(--xf-z-sticky);
  background-color: var(--bg-card);
}
</style>
