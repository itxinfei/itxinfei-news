<template>
  <div class="filter">
    <header>图片管理</header>
    <div class="container">
      <el-radio-group v-model="activeSelect" size="small" style="margin-bottom: 30px" @change="loadData">
        <el-radio-button value="0">全部</el-radio-button>
        <el-radio-button value="1">收藏</el-radio-button>
      </el-radio-group>
      <el-button type="primary" class="upload-btn" @click="showPicDialog = true">上传图片</el-button>
      <div class="img-list">
        <div v-for="img in imgData" :key="img.id" class="img-list-item">
          <img :src="img.url" alt="素材" />
          <div v-if="activeSelect === '0'" class="operate">
            <img :src="img.is_collection ? collectSelectedIcon : collectIcon" alt="收藏" @click="collectOrCancel(img)" />
            <img :src="delIcon" alt="删除" @click="delImgItem(img)" />          </div>
        </div>
      </div>
      <div class="pagination">
        <el-pagination
          background
          layout="prev, pager, next, jumper"
          :total="imgPage.total"
          :page-count="imgPage.pageCount"
          :page-size="imgPage.pageSize"
          :current-page="imgPage.currentPage"
          @current-change="pageChange"
        />
      </div>
    </div>
    <el-dialog v-model="showPicDialog" width="50%" :show-close="false" center title="上传图片" :before-close="closeModal">
      <Upload v-if="showPicDialog" :img-change="imgChangeCall" />
      <template #footer>
        <el-button type="primary" @click="closeModal">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：图片素材管理，收藏/删除/上传
 */
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getAllImgData, delImg, collectOrCancel } from '@/api/publish'
import Upload from '@/components/Upload/upload.vue'
import collectIcon from '@/assets/collect.png'
import collectSelectedIcon from '@/assets/collect_select.png'
import delIcon from '@/assets/del.png'

interface ImgItem {
  id: string | number
  url: string
  is_collection: number
}

const imgPage = reactive({ total: 0, currentPage: 1, pageCount: 0, pageSize: 15 })
const imgChange = ref(false)
const showPicDialog = ref(false)
const activeSelect = ref('0')
const imgData = ref<ImgItem[]>([])

async function loadData(): Promise<void> {
  await getImgData({ page: imgPage.currentPage, size: imgPage.pageSize, is_collected: activeSelect.value })
}

function pageChange(newPage: number): void {
  imgPage.currentPage = newPage
  loadData()
}

async function getImgData(params: Record<string, unknown>): Promise<void> {
  const result = await getAllImgData(params)
  imgData.value = (result.data as unknown as { list: ImgItem[] }).list || []
  imgPage.total = ((result.data as unknown as { total: number }).total) || 0
  imgPage.pageCount = Math.ceil(imgPage.total / imgPage.pageSize)
}

async function collectOrCancelItem(img: ImgItem): Promise<void> {
  let isCollected = img.is_collection
  isCollected = isCollected === 1 ? 0 : 1
  await collectOrCancel(img.id, { isCollected })
  img.is_collection = isCollected
  ElMessage({ type: 'success', message: '操作成功' })
}

async function delImgItem(img: ImgItem): Promise<void> {
  try {
    await ElMessageBox.confirm('确认删除该素材?', '提示', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' })
    await delImg(img.id)
    ElMessage({ type: 'success', message: '删除成功' })
    loadData()
  } catch {
    // 取消
  }
}

function imgChangeCall(): void {
  imgChange.value = true
}

function closeModal(): void {
  if (imgChange.value) {
    loadData()
    imgChange.value = false
  }
  showPicDialog.value = false
}

onMounted(() => {
  loadData()
})
</script>

<style lang="scss" scoped>
.filter {
  background-color: var(--surface-card);
  text-align: left;
  border: 1px solid var(--line);

  header {
    border-bottom: 1px dashed var(--line-strong);
    margin: 0 var(--space-1);
    padding: 0 var(--space-2);
    font-size: var(--font-base);
    height: 55px;
    line-height: 55px;
    color: var(--text-title);
  }

  .container {
    position: relative;
    padding: var(--space-4);

    .upload-btn {
      position: absolute;
      right: 40px;
      top: 80px;
    }
  }

  .img-list {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-content: center;

    .img-list-item {
      margin: var(--space-6) var(--space-8);
      width: 150px;
      height: 150px;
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
        height: 30px;
        background: var(--surface-hover);
        bottom: 0;
        left: 0;
        display: flex;
        flex-direction: row;
        justify-content: space-around;
        align-items: center;

        img {
          width: 16px;
          height: 16px;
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
