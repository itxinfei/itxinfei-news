<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：素材管理页（全部/收藏切换 + 图片网格 + 收藏/删除操作 + 上传弹层 + 分页）
-->
<template>
  <div class="filter">
    <header class="page-header">图片管理</header>
    <div class="container">
      <el-radio-group v-model="activeSelect" size="small" class="collect-radio" @change="loadData">
        <el-radio-button value="0">全部</el-radio-button>
        <el-radio-button value="1">收藏</el-radio-button>
      </el-radio-group>
      <el-button type="primary" class="upload-btn" @click="showPicDialog = true">上传图片</el-button>
      <div v-loading="loading" class="img-list">
        <div v-for="img in imgData" :key="img.id" class="img-list-item">
          <img :src="img.url" :alt="`素材-${img.id}`" />
          <div v-if="activeSelect === '0'" class="operate">
            <img
              :src="img.is_collection ? collectSelectedIcon : collectIcon"
              alt="收藏"
              @click="collectOrCancel(img)"
            />
            <img :src="delIcon" alt="删除" @click="delImg(img)" />
          </div>
        </div>
      </div>
      <el-empty v-if="!loading && !imgData.length" description="暂无素材" />
      <div class="pagination">
        <el-pagination
          background
          layout="prev, pager, next, jumper"
          :total="imgPage.total"
          :page-size="imgPage.pageSize"
          v-model:current-page="imgPage.currentPage"
          @current-change="pageChange"
        />
      </div>
    </div>
    <el-dialog
      v-model="showPicDialog"
      width="50%"
      :show-close="false"
      :center="true"
      title="上传图片"
      @close="closeModal"
    >
      <upload-pic v-if="showPicDialog" :img-change="imgChangeCall" />
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="closeModal">关闭</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getAllImgData, delImg as delImgApi, collectOrCancel as collectOrCancelApi } from '@/api/publish'
import UploadPic from '@/components/Upload/UploadPic.vue'
import type { ImageItem } from '@/types/api'
import collectIconImg from '@/assets/collect.png'
import collectSelectedIconImg from '@/assets/collect_select.png'
import delIconImg from '@/assets/del.png'

const collectIcon = collectIconImg // 收藏图标
const collectSelectedIcon = collectSelectedIconImg // 已收藏图标
const delIcon = delIconImg // 删除图标

const imgPage = reactive({
  total: 0,
  currentPage: 1,
  pageCount: 0,
  pageSize: 15
})
// 是否上传过图片导致数据变化：控制关闭弹层后是否重新加载
const imgChange = ref(false)
const showPicDialog = ref(false)
const activeSelect = ref('0')
const imgData = ref<ImageItem[]>([]) // 素材数据，同时作为收藏与全部数据的引用
const loading = ref(false)

onMounted(() => {
  loadData()
})

/** 初始化 / 条件变化时加载 */
function loadData(): void {
  getImgData({
    page: imgPage.currentPage,
    size: imgPage.pageSize,
    is_collected: activeSelect.value
  })
}

/** 页码变化 */
function pageChange(newPage: number): void {
  imgPage.currentPage = newPage
  loadData()
}

/** 获取图片素材 */
async function getImgData(params: Record<string, unknown>): Promise<void> {
  loading.value = true
  try {
    const result = await getAllImgData(params)
    imgData.value = result.list ?? []
    imgPage.total = result.total ?? 0
    imgPage.pageCount = Math.ceil(imgPage.total / imgPage.pageSize)
  } finally {
    loading.value = false
  }
}

/** 收藏 / 取消收藏 */
async function collectOrCancel(img: ImageItem): Promise<void> {
  let isCollected = img.is_collection ?? 0
  if (isCollected === 1) {
    isCollected = 0
  } else {
    isCollected = 1
  }
  // 取相反状态
  await collectOrCancelApi(img.id, { isCollected })
  img.is_collection = isCollected
  ElMessage({ type: 'success', message: '操作成功' })
}

/** 删除图片 */
async function delImg(img: ImageItem): Promise<void> {
  try {
    await ElMessageBox.confirm('确认删除该素材?')
    await delImgApi(img.id) // 删除数据
    ElMessage({ type: 'success', message: '删除成功' })
    loadData()
  } catch {
    // 用户取消删除
  }
}

/** 上传成功后记录变化状态 */
function imgChangeCall(): void {
  // 图片变化了，记录改变的状态，用于关闭弹层时重新加载数据
  imgChange.value = true
}

/** 关闭弹层 */
function closeModal(): void {
  // 不在 click 表达式里直接关弹层，避免关闭回调顺序问题
  if (imgChange.value) {
    loadData()
    imgChange.value = false
  }
  showPicDialog.value = false
}
</script>

<style lang="scss" scoped>
.filter {
  background-color: var(--surface-card);
  text-align: left;
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius-lg);

  .page-header {
    border-bottom: var(--border-width) dashed var(--line-strong);
    margin: 0 var(--space-1);
    padding: 0 var(--space-2);
    font-size: var(--font-small);
    height: var(--space-6);
    line-height: var(--space-6);
    color: var(--text-title);
  }

  .container {
    position: relative;
    padding: var(--space-5);

    .collect-radio {
      margin-bottom: var(--space-6);
    }

    .upload-btn {
      position: absolute;
      right: var(--space-6);
      top: calc(var(--space-6) + var(--space-5));
    }
  }

  .img-list {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-content: center;

    .img-list-item {
      margin: var(--space-6) var(--space-5);
      width: var(--material-min-w);
      height: var(--material-min-h);
      position: relative;

      img {
        width: 100%;
        height: 100%;
        border-radius: var(--radius-sm);
        object-fit: cover;
      }

      .operate {
        position: absolute;
        width: 100%;
        height: var(--op-bar-h);
        background: var(--surface-muted);
        bottom: 0;
        left: 0;
        display: flex;
        flex-direction: row;
        justify-content: space-around;
        align-items: center;

        img {
          width: var(--space-4);
          height: var(--space-4);
          cursor: pointer;
        }
      }
    }
  }

  .pagination {
    width: 100%;
    text-align: center;
  }
}
</style>
