<template>
  <div class="tinymce-container">
    <header>发表文章</header>
    <el-form ref="formRef" label-width="120px">
      <el-form-item label="标题" prop="title">
        <el-input v-model="formData.title" placeholder="文章名称" class="filter-item" />
      </el-form-item>
      <el-form-item label="标签" prop="labels">
        <el-input v-model="formData.labels" placeholder="内容标签" class="filter-item" />
      </el-form-item>
      <el-form-item label="频道：" prop="channel_id">
        <el-select v-model="formData.channel_id" size="small" class="filter-item">
          <el-option v-for="item in channelList" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="定时：" prop="publish_time">
        <el-date-picker v-model="formData.publish_time" type="datetime" class="filter-item" placeholder="选择日期时间" default-time="12:00:00" />
      </el-form-item>
      <el-form-item label="内容">
        <NewsEditor ref="newsEditorRef" :data="editorContent" @add-img="selectNewsImg" />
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
          <div class="title">点击图标选择图片</div>
          <img :src="singlePic ? host + singlePic : uploadImgUrl" alt="封面" />
        </div>
        <div v-if="formData.type === '3'" class="three-pic">
          <div v-for="(item, index) in threePicList" :key="index" class="three-pic-item" @click="selectThreePic(index)">
            <div class="title">点击图标选择图片</div>
            <img :src="item ? host + item : uploadImgUrl" alt="封面" />
          </div>
        </div>
      </el-form-item>
      <el-form-item class="btn">
        <el-button type="primary" class="filter-item" @click="publish(false)">提交审核</el-button>
        <el-button class="filter-item" @click="publish(true)">存入草稿</el-button>
      </el-form-item>
    </el-form>
    <el-dialog v-model="showPicDialog" width="50%" :close-on-click-modal="false" :show-close="false" center>
      <el-tabs v-model="activeName">
        <el-tab-pane label="素材库" name="first">
          <el-radio-group v-model="activeName2" style="margin-bottom: 30px" @change="getImgData">
            <el-radio-button value="all">全部</el-radio-button>
            <el-radio-button value="collect">收藏</el-radio-button>
          </el-radio-group>
          <div class="img-list-con">
            <div v-for="item in imgData" :key="item.id" class="img-list" @click="selectPic(item.id, item.url)">
              <img :src="item.url" alt="素材" />
              <img v-if="item.id === selectedImg.id" :src="selectedCheckIcon" class="selected" alt="已选" />
            </div>
          </div>
          <div class="pagination">
            <el-pagination
              background
              layout="total, prev, pager, next, jumper"
              :page-size="imgPage.pageSize"
              :total="imgPage.total"
              :page-count="imgPage.pageCount"
              :current-page="imgPage.currentPage"
              @current-change="getImgData"
            />
          </div>
        </el-tab-pane>
        <el-tab-pane label="上传图片" name="second">
          <Upload :img-change="uploadSuccess" />
        </el-tab-pane>
      </el-tabs>
      <template #footer>
        <el-button @click="cancleImg">取 消</el-button>
        <el-button type="primary" @click="btnOKImg">确 定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：发表文章，含图文编辑、封面选择、素材库
 */
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import NewsEditor from '@/components/editor/news-editor.vue'
import Upload from '@/components/Upload/upload.vue'
import { getArticleById } from '@/api/content'
import { getAllImgData, getChannels, publishArticles, modifyArticles } from '@/api/publish'
import picBg from '@/assets/pic_bg.png'
import selectedCheckIcon from '@/assets/selected.png'

interface ChannelItem {
  id: string | number
  name: string
}

interface ImgItem {
  id?: string | number
  url?: string
}

const route = useRoute()
const router = useRouter()

const formRef = ref()
const newsEditorRef = ref<InstanceType<typeof NewsEditor>>()

const formData = reactive({
  id: '',
  title: '',
  type: '3',
  labels: '',
  publish_time: '',
  channel_id: null as string | number | null
})
const host = ref('')
const singlePic = ref<string | null>(null)
const threePicList = ref<(string | null)[]>([null, null, null])
const channelList = ref<ChannelItem[]>([])
const showPicDialog = ref(false)
const activeName = ref('first')
const activeName2 = ref('all')
const uploadImgUrl = picBg
const imgPage = reactive({ total: 0, currentPage: 1, pageSize: 5, pageCount: 1 })
const imgData = ref<ImgItem[]>([])
const selectedImg = ref<ImgItem>({})
const currentType = reactive<{ key: number; type: string; index?: number }>({ key: 0, type: '' })
const editorContent = ref<{ type: 'text' | 'image'; value: string; style?: Record<string, string> }[]>([])

async function getChannelsData(): Promise<void> {
  const result = await getChannels()
  channelList.value = result.data as unknown as ChannelItem[]
}

async function getArticle(id: string): Promise<void> {
  const result = await getArticleById(id)
  const data = result.data as unknown as Record<string, unknown>
  formData.id = data.id as string
  formData.title = data.title as string
  formData.channel_id = data.channel_id as string | number
  formData.labels = data.labels as string
  formData.type = String(data.type)
  formData.publish_time = data.publish_time as string
  host.value = (result.host as string) || ''
  transImages(formData.type, data.images as string)
}

function transImages(type: string, images: string): void {
  const imgs = images.split(',')
  if (type === '1') {
    singlePic.value = imgs[0]
  } else if (type === '3') {
    threePicList.value = [...imgs]
  }
}

function selectPic(id: string | number | undefined, url: string | undefined): void {
  if (url !== undefined) {
    selectedImg.value = { id, url }
  }
}

function uploadSuccess(url: string): void {
  selectedImg.value = { url }
}

function selectNewsImg(data: { key: number; type: string }): void {
  currentType.key = data.key
  currentType.type = 'insert'
  uploadPic()
}

function uploadPic(): void {
  imgPage.currentPage = 1
  showPicDialog.value = true
  getImgData()
}

function btnOKImg(): void {
  if (selectedImg.value.url) {
    if (currentType.type === 'single') {
      singlePic.value = selectedImg.value.url
    } else if (currentType.type === 'three') {
      threePicList.value[currentType.index as number] = selectedImg.value.url
    } else if (currentType.type === 'insert') {
      newsEditorRef.value?.saveImage(
        { key: currentType.key, type: 'add' as 'add' | 'edit' },
        selectedImg.value.url
      )
    }
  }
  currentType.key = 0
  currentType.type = ''
  selectedImg.value = {}
  showPicDialog.value = false
}

function cancleImg(): void {
  showPicDialog.value = false
}

function selectThreePic(index: number): void {
  currentType.type = 'three'
  currentType.index = index
  uploadPic()
}

function selectSinglePic(): void {
  currentType.type = 'single'
  uploadPic()
}

async function getImgData(page?: unknown): Promise<void> {
  let temp = page === undefined ? imgPage.currentPage : page
  try {
    temp = parseInt(temp as string)
  } catch {
    temp = 1
  }
  const isCollect = activeName2.value === 'collect'
  const result = await getAllImgData({
    size: imgPage.pageSize,
    page: temp,
    is_collected: isCollect ? 1 : 0
  })
  imgData.value = (result.data as unknown as { list: ImgItem[] }).list || []
  imgPage.total = ((result.data as unknown as { total: number }).total) || 0
  imgPage.pageCount = Math.ceil(imgPage.total / imgPage.pageSize)
}

function getImages(): string[] {
  if (formData.type === '1' || formData.type === '3') {
    if (formData.type === '1') {
      return singlePic.value ? [singlePic.value] : []
    }
    return threePicList.value.filter((item) => item !== null) as string[]
  }
  return []
}

async function publish(draft: boolean): Promise<void> {
  const articleId = route.query.articleId as string | undefined
  const params = { draft }
  const images = getImages()
  const data = {
    ...formData,
    images,
    content: newsEditorRef.value?.getContent() || ''
  }
  if (!draft) {
    if (!data.title || data.title.length < 5 || data.title.length > 32) {
      ElMessage({ type: 'warning', message: '文章标题不能小于5个字符或大于32个字符' })
      return
    }
    if (!data.labels || data.title.length > 20) {
      ElMessage({ type: 'warning', message: '内容标签不能为或超过20字符' })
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
    if ((data.type === '1' && images.length !== 1) || (data.type === '3' && images.length !== 3)) {
      ElMessage({ type: 'warning', message: '文章封面未设置' })
      return
    }
  }
  if (!articleId) {
    await publishArticles(params, data)
  } else {
    await modifyArticles(articleId, params, data)
  }
  ElMessage({ type: 'success', message: articleId ? '编辑文章成功' : '新增文章成功' })
  router.replace({ path: '/article/list' })
}

onMounted(() => {
  const articleId = route.query.articleId as string | undefined
  if (articleId) {
    getArticle(articleId)
  }
  getChannelsData()
})
</script>

<style lang="scss" scoped>
.tinymce-container {
  background-color: var(--surface-card);
  text-align: left;
  border: 1px solid var(--line);

  header {
    color: var(--text-title);
    font-size: var(--font-base);
    height: 55px;
    line-height: 55px;
    padding: 0 var(--space-3);
    background-color: var(--surface-hover);
    border-bottom: 1px solid var(--line);
  }

  .el-form {
    padding: var(--space-4) var(--space-6) 0 0;

    .el-form-item {
      margin: var(--space-5) 0;
    }

    .filter-item {
      width: 400px;
    }

    .btn {
      border-top: 1px solid var(--line);
      margin: 0 var(--space-3);
      padding: var(--space-6) 0;
    }
  }

  .img-list {
    width: 128px;
    height: 100px;
    float: left;
    margin: 0 auto;
    border: 1px solid var(--line);
    overflow: hidden;
    border-radius: var(--radius-sm);
    margin: 0 var(--space-4) var(--space-4) 0;
    position: relative;

    img {
      width: 128px;
      height: 100px;
      display: block;
      cursor: pointer;
      object-fit: cover;
    }

    .selected {
      width: 60px;
      height: 60px;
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
    margin-left: var(--space-4);
    height: 250px;
  }

  .pagination {
    text-align: center;
  }

  .single-pic {
    border: 1px solid var(--line-strong);
    width: 280px;
    height: 280px;
    border-radius: var(--radius-sm);

    .title {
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
    border: 1px solid var(--line-strong);
    width: 840px;

    .three-pic-item {
      width: 280px;

      .title {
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
}
</style>
