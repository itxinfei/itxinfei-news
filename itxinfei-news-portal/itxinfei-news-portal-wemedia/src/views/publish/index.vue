<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：发表文章页（标题/标签/频道/定时/内容块编辑器/封面选择 + 素材库弹层）
-->
<template>
  <div class="tinymce-container">
    <header class="page-header">发表文章</header>
    <el-form ref="formRef" label-width="120px">
      <el-form-item label="标题" prop="title">
        <el-input v-model="formData.title" placeholder="文章名称" class="filter-item form-input" />
      </el-form-item>
      <el-form-item label="标签" prop="labels">
        <el-input v-model="formData.labels" placeholder="内容标签" class="filter-item form-input" />
      </el-form-item>
      <el-form-item label="频道：" prop="channel_id">
        <el-select v-model="formData.channel_id" size="small" class="form-input">
          <el-option
            v-for="item in channelList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="定时：" prop="publish_time">
        <el-date-picker
          v-model="formData.publish_time"
          type="datetime"
          class="form-input"
          placeholder="选择日期时间"
          default-time="12:00:00"
        />
      </el-form-item>
      <el-form-item label="内容">
        <news-editor ref="newsEditorRef" @addImg="selectNewsImg" />
      </el-form-item>
      <el-form-item label="封面">
        <el-radio-group v-model="formData.type">
          <el-radio value="1">单图</el-radio>
          <el-radio value="3">三图</el-radio>
          <el-radio value="0">无图</el-radio>
          <el-radio value="-1">自动</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item v-if="formData.type === '1' || formData.type === '3'">
        <div v-if="formData.type === '1'" class="single-pic" @click="selectSinglePic">
          <div class="pic-title">点击图标选择图片</div>
          <img :src="parseImage(singlePic)" alt="单图封面" />
        </div>
        <div v-if="formData.type === '3'" class="three-pic">
          <div
            v-for="(item, index) in threePicList"
            :key="index"
            class="three-pic-item"
            @click="selectThreePic(index)"
          >
            <div class="pic-title">点击图标选择图片</div>
            <img :src="parseImage(item)" :alt="`三图封面-${index + 1}`" />
          </div>
        </div>
      </el-form-item>
      <el-form-item class="btn">
        <el-button type="primary" class="filter-item" @click="publish(false)">提交审核</el-button>
        <el-button class="filter-item" @click="publish(true)">存入草稿</el-button>
      </el-form-item>
    </el-form>

    <el-dialog
      v-model="showPicDialog"
      width="50%"
      :close-on-click-modal="false"
      :show-close="false"
      :center="true"
      title="选择图片"
    >
      <el-tabs v-model="activeName" type="card">
        <el-tab-pane label="素材库" name="first">
          <el-radio-group v-model="activeName2" class="collect-radio" @change="getImgData">
            <el-radio-button value="all">全部</el-radio-button>
            <el-radio-button value="collect">收藏</el-radio-button>
          </el-radio-group>
          <div v-loading="imgLoading" class="img-list-con">
            <div
              v-for="item in imgData"
              :key="item.id"
              class="img-list"
              @click="selectPic(item.id, item.url)"
            >
              <img :src="item.url" :alt="`素材-${item.id}`" />
              <img v-if="item.id === selectedImg.id" :src="selectedImgUrl" class="selected" alt="已选中" />
            </div>
            <el-empty v-if="!imgLoading && !imgData.length" description="暂无素材" />
          </div>
          <div class="pagination">
            <el-pagination
              background
              layout="total, prev, pager, next, jumper"
              :page-size="imgPage.pageSize"
              :total="imgPage.total"
              v-model:current-page="imgPage.currentPage"
              @current-change="getImgData"
            />
          </div>
        </el-tab-pane>
        <el-tab-pane label="上传图片" name="second">
          <upload-pic :img-change="uploadSuccess" />
        </el-tab-pane>
      </el-tabs>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancleImg">取 消</el-button>
          <el-button type="primary" @click="btnOKImg">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import NewsEditor from '@/components/editor/NewsEditor.vue'
import UploadPic from '@/components/Upload/UploadPic.vue'
import { getArticleById } from '@/api/content'
import {
  getAllImgData,
  getChannels as getChannelsApi,
  publishArticles,
  modifyArticles
} from '@/api/publish'
import type { ChannelItem, ImageItem } from '@/types/api'
import selectedPic from '@/assets/selected.png'
import uploadImgPic from '@/assets/pic_bg.png'

const route = useRoute()
const router = useRouter()

const formRef = ref()
const newsEditorRef = ref<InstanceType<typeof NewsEditor> | null>(null)

const formData = reactive({
  id: '' as string,
  title: '', // 标题
  type: '3',
  labels: '',
  publish_time: '' as string | number,
  channel_id: null as string | number | null // 频道ID
})

const host = ref('') // 图片host
const singlePic = ref<string | null>(null) // 单图模式
const threePicList = ref<(string | null)[]>([null, null, null]) // 三图模式
const channelList = ref<ChannelItem[]>([])
const showPicDialog = ref(false) // 显示图片选择弹层
const activeName = ref('first')
const activeName2 = ref('all')
const selectedImgUrl = selectedPic
const uploadImgUrl = uploadImgPic
const imgLoading = ref(false)
const imgData = ref<ImageItem[]>([]) // 素材图片数据
const selectedImg = reactive<{ id?: string | number; url?: string }>({}) // 已选择的图片
// 编辑器请求插入图片时的回传载荷（key + add/edit），确定时原样交回编辑器
const editorPayload = ref<{ key: number; type: 'add' | 'edit' } | null>(null)
// 弹层操作类型：single 单图 / three 三图（带索引）/ insert 插入编辑器
const currentType = reactive<{ type: string; index: number }>({ type: '', index: 0 })
const imgPage = reactive({
  total: 0, // 总条数
  currentPage: 1, // 第几页
  pageSize: 5, // 每页多少条
  pageCount: 1 // 共多少页
})

onMounted(() => {
  const { articleId } = route.query
  if (articleId) {
    // 如果 id 存在，则拉取文章数据（编辑态）
    getArticle(articleId as string)
  }
  getChannels() // 拉取文章频道
})

/** 解析图片地址：远程直链直接用，相对路径拼接 host，无图用占位图 */
function parseImage(item: string | null): string {
  if (item) {
    if (item.indexOf('http') > -1) {
      return item
    }
    return host.value + item
  }
  return uploadImgUrl
}

/** 获取文章频道 */
async function getChannels(): Promise<void> {
  const result = await getChannelsApi()
  channelList.value = result.data ?? []
}

/** 获取文章（编辑回显） */
async function getArticle(id: string): Promise<void> {
  const result = await getArticleById(id)
  const data = result.data
  if (!data) {
    return
  }
  formData.id = String(data.id)
  formData.title = data.title
  formData.channel_id = data.channel_id
  formData.labels = data.labels
  formData.type = String(data.type)
  formData.publish_time = data.publish_time ?? ''
  let conts: unknown[] = []
  if (data.content) {
    try {
      conts = JSON.parse(data.content) as unknown[]
    } catch {
      // 内容非合法 JSON 时按空内容处理，保持与原 eval 容错口径一致
    }
  }
  newsEditorRef.value?.setContent(conts)
  host.value = (result.host as string) ?? ''
  transImages(formData.type, data.images ?? '') // 还原封面数据
}

/** 选择一张素材图片 */
function selectPic(id: string | number, url: string): void {
  selectedImg.id = id
  selectedImg.url = url
}

/** 上传成功后（新图片直接视为已选中） */
function uploadSuccess(url: string): void {
  selectedImg.url = url
}

/** 编辑器请求插入图片 */
function selectNewsImg(payload: { key: number; type: 'add' | 'edit' }): void {
  editorPayload.value = payload
  currentType.type = 'insert'
  uploadPic()
}

/** 打开素材选择弹层 */
function uploadPic(): void {
  imgPage.currentPage = 1
  showPicDialog.value = true
  getImgData()
}

/** 确认插入 / 替换封面 */
function btnOKImg(): void {
  if (selectedImg.url) {
    if (selectedImg.url.indexOf('http') > 0) {
      selectedImg.url = host.value + selectedImg.url
    }
    if (currentType.type === 'single') {
      singlePic.value = selectedImg.url
    } else if (currentType.type === 'three') {
      // 三张图时，按索引更新对应位置
      threePicList.value[currentType.index] = selectedImg.url
    } else if (currentType.type === 'insert') {
      newsEditorRef.value?.saveImage(
        editorPayload.value ?? { key: 0, type: 'add' },
        selectedImg.url
      )
    }
  }
  currentType.type = '' // 清空类型缓存
  editorPayload.value = null
  selectedImg.id = undefined
  selectedImg.url = undefined
  showPicDialog.value = false
}

/** 取消选择 */
function cancleImg(): void {
  showPicDialog.value = false
}

/** 点击三图中的图片 */
function selectThreePic(index: number): void {
  currentType.type = 'three'
  currentType.index = index // 记录图片索引，按顺序不能乱
  uploadPic()
}

/** 点击单张图片 */
function selectSinglePic(): void {
  currentType.type = 'single'
  uploadPic()
}

/** 拉取素材图片数据 */
async function getImgData(page?: number): Promise<void> {
  let temp = page === undefined ? imgPage.currentPage : page
  try {
    temp = parseInt(String(temp), 10)
  } catch (e) {
    temp = 1
  }
  const isCollect = activeName2.value === 'collect' // 是否是收藏列表
  imgLoading.value = true
  try {
    const result = await getAllImgData({
      size: imgPage.pageSize,
      page: temp,
      is_collected: isCollect ? 1 : 0 // 是否收藏
    })
    imgData.value = result.list ?? []
    imgPage.total = result.total ?? 0
    imgPage.pageCount = Math.ceil(imgPage.total / imgPage.pageSize)
  } finally {
    imgLoading.value = false
  }
}

/** 编辑回显时转换封面图片 */
function transImages(type: string, images: string): void {
  const list = images.split(',')
  if (type === '1') {
    singlePic.value = list[0]
  } else if (type === '3') {
    threePicList.value = [...list]
  }
}

/** 组装提交的封面图列表 */
function getImages(): string[] {
  if (formData.type === '1' || formData.type === '3') {
    if (formData.type === '1') {
      return singlePic.value ? [singlePic.value] : []
    }
    return threePicList.value.filter((item): item is string => Boolean(item))
  }
  return []
}

/** 发布文章 / 存草稿 */
async function publish(draft: boolean): Promise<void> {
  const { articleId } = route.query
  const params = { draft } // 路径参数
  const images = getImages()
  const data = {
    ...formData,
    images,
    status: draft ? 0 : 1,
    content: newsEditorRef.value?.getContent() ?? ''
  } // 请求参数
  if (!draft) {
    // 非草稿需要校验
    if (!data.title || data.title.length < 5 || data.title.length > 32) {
      ElMessage({
        type: 'warning',
        message: '文章标题不能小于5个字符或大于32个字符'
      })
      return
    }
    if (!data.labels || data.labels.length > 20) {
      ElMessage({ type: 'warning', message: '内容标签不能为空或超过20字符' })
      return
    }
    if (!data.content) {
      ElMessage({ type: 'warning', message: '文章内容不能为空' })
      return
    }
    if (!data.channel_id) {
      ElMessage({ type: 'warning', message: '文章频道不能为空' })
      return
    }
    if (
      (data.type === '1' && data.images.length !== 1) ||
      (data.type === '3' && data.images.length !== 3)
    ) {
      ElMessage({ type: 'warning', message: '文章封面未设置' })
      return
    }
  }
  // 编辑或者发布文章
  if (articleId) {
    await modifyArticles(articleId as string, params, data)
  } else {
    await publishArticles(params, data)
  }
  ElMessage({
    type: 'success',
    message: articleId ? '编辑文章成功' : '新增文章成功'
  })
  router.replace({ path: '/article/list' })
}
</script>

<style lang="scss" scoped>
.tinymce-container {
  background-color: var(--surface-card);
  text-align: left;
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius-lg);

  .page-header {
    color: var(--text-title);
    font-size: var(--font-small);
    height: var(--space-6);
    line-height: var(--space-6);
    padding: 0 var(--space-4);
    background-color: var(--fill-hover);
    border-bottom: var(--border-width) solid var(--line);
  }

  .el-form {
    padding: var(--space-5) var(--space-6) var(--space-5) 0;

    .el-form-item {
      margin: var(--space-5) 0;
    }

    .form-input {
      width: 400px;
    }
  }

  .btn {
    border-top: var(--border-width) solid var(--line);
    margin: 0 var(--space-4);
    padding: var(--space-6) 0;
  }
}

.img-list {
  width: 128px;
  height: 100px;
  float: left;
  margin: 0 auto var(--space-5) var(--space-5);
  border: var(--border-width) solid var(--line);
  overflow: hidden;
  border-radius: var(--radius-sm);
  position: relative;

  img {
    width: 128px;
    height: 100px;
    display: block;
    cursor: pointer;
  }

  .selected {
    width: var(--selected-size);
    height: var(--selected-size);
    position: absolute;
    bottom: 0;
    left: 0;
    margin-left: 50%;
    margin-bottom: 50%;
    transform: translate(-30px, 50px);
  }
}

.img-list-con {
  overflow: hidden;
  margin-left: var(--space-5);
  min-height: 250px;
}

.collect-radio {
  margin-bottom: var(--space-6);
}

.pagination {
  text-align: center;
}

.single-pic {
  border: var(--border-width) solid var(--line-strong);
  width: 280px;
  height: 280px;
  border-radius: var(--radius-md);
  box-sizing: border-box;

  .pic-title {
    text-align: center;
  }

  img {
    width: 220px;
    height: 220px;
    margin: 0 auto;
    display: block;
  }
}

.three-pic {
  display: flex;
  flex-direction: row;
  border: var(--border-width) solid var(--line-strong);
  width: 840px;
  box-sizing: border-box;

  .three-pic-item {
    width: 280px;

    .pic-title {
      text-align: center;
    }

    img {
      width: 220px;
      height: 220px;
      margin: 0 auto;
      display: block;
    }
  }
}
</style>
