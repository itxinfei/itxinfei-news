<template>
  <div class="item-wrapper">
    <div v-for="(item, key) in content" :key="key" class="item">
      <div class="item-t-bar">
        <li title="删除" @click="deleteItem(key as number)">
          <el-icon><Close /></el-icon>
        </li>
        <li v-if="item.type === 'text'" title="恢复样式" @click="clearStyle(key as number)">
          <el-icon><RefreshLeft /></el-icon>
        </li>
        <li v-if="item.type === 'text'" title="编辑内容" @click="editText(key as number)">
          <el-icon><Edit /></el-icon>
        </li>
        <li v-if="item.type === 'image'" title="重新选择" @click="editImg(key as number)">
          <el-icon><Edit /></el-icon>
        </li>
        <li v-if="item.type === 'text'" title="加粗" @click="bold(key as number)">
          <el-icon><SemiSelect /></el-icon>
        </li>
        <li title="上移" @click="up(key as number)">
          <el-icon><Top /></el-icon>
        </li>
        <li title="下移" @click="down(key as number)">
          <el-icon><Bottom /></el-icon>
        </li>
        <li v-if="item.type === 'text'" title="加大字号" @click="upFontSize(key as number)">
          <el-icon><ZoomIn /></el-icon>
        </li>
        <li v-if="item.type === 'text'" title="减小字号" @click="downFontSize(key as number)">
          <el-icon><ZoomOut /></el-icon>
        </li>
        <li title="添加文字" class="float-left" @click="addText(key as number)">
          <el-icon><Document /></el-icon>
        </li>
        <li title="添加图片" class="float-left" @click="addImg(key as number)">
          <el-icon><Picture /></el-icon>
        </li>
      </div>
      <div v-if="item.type === 'text'" class="item-t" :style="item.style">{{ item.value }}</div>
      <div v-if="item.type === 'image'" class="item-i">
        <img :src="item.value as string" style="max-width: 290px" alt="内容" />
      </div>
    </div>
    <el-dialog v-model="controller.dialogTextVisible" :title="controller.editorTitle" width="500px">
      <el-input v-model="controller.editorText" type="textarea" :rows="5" placeholder="请输入内容" />
      <template #footer>
        <el-button @click="saveText('cancel')">取 消</el-button>
        <el-button type="primary" @click="saveText('ok')">确 定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：图文内容块编辑器，支持文字/图片块的增删改与样式调整
 */
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Close,
  RefreshLeft,
  Edit,
  SemiSelect,
  Top,
  Bottom,
  ZoomIn,
  ZoomOut,
  Document,
  Picture
} from '@element-plus/icons-vue'

interface ContentItem {
  type: 'text' | 'image'
  value: string
  style?: Record<string, string>
}

const props = withDefaults(
  defineProps<{
    data?: ContentItem[]
  }>(),
  {
    data: () => [
      { type: 'text', value: '这个暑期档被灭霸打了响指之后就显得非常暗淡。' },
      { type: 'text', value: '唯一振奋人心的大概就是复活的这部《长安十二时辰》。' },
      { type: 'image', value: 'https://p3.pstatp.com/large/pgc-image/RVFRw8xCiUeTbd', style: { width: '100%', maxWidth: '290px' } }
    ]
  }
)

const emit = defineEmits<{
  addImg: [data: { key: number; type: 'add' | 'edit' }]
}>()

const content = ref<ContentItem[]>([...props.data])
const controller = reactive({
  editorKey: 0,
  editorTitle: '',
  editorText: '',
  dialogTextVisible: false
})

function deleteItem(key: number): void {
  ElMessageBox.confirm('删除后不可找回，确认删除吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      content.value.splice(key, 1)
      ElMessage({ type: 'success', message: '删除成功!' })
    })
    .catch(() => {})
}

function clearStyle(key: number): void {
  getStyle(key, 'fontWeight', '0')
  content.value[key].style = {}
}

function editImg(key: number): void {
  emit('addImg', { key, type: 'edit' })
}

function addImg(key: number): void {
  emit('addImg', { key, type: 'add' })
}

function addText(key: number): void {
  controller.editorTitle = '添加文字'
  controller.editorKey = key
  controller.editorText = ''
  controller.dialogTextVisible = true
}

function editText(key: number): void {
  controller.editorTitle = '编辑文字'
  controller.editorKey = key
  controller.editorText = content.value[key].value
  controller.dialogTextVisible = true
}

function saveImage(data: { key: number; type: 'add' | 'edit' }, image: string): void {
  if (data.type === 'add') {
    content.value.splice(data.key, 0, { type: 'image', value: image })
  } else {
    content.value[data.key].type = 'image'
    content.value[data.key].value = image
  }
}

function saveText(button: 'ok' | 'cancel'): void {
  if (button === 'ok') {
    if (controller.editorText !== '') {
      if (controller.editorTitle === '编辑文字') {
        content.value[controller.editorKey].value = controller.editorText
        controller.dialogTextVisible = false
      } else {
        content.value.splice(controller.editorKey, 0, { type: 'text', value: controller.editorText })
        controller.dialogTextVisible = false
      }
    } else {
      ElMessage({ message: '文字内容不能为空！', type: 'warning' })
    }
  } else {
    controller.dialogTextVisible = false
  }
}

function bold(key: number): void {
  let temp = getStyle(key, 'fontWeight', 'normal')
  temp = temp !== 'bold' ? 'bold' : 'normal'
  content.value[key].style = { ...(content.value[key].style || {}), fontWeight: temp }
}

function up(key: number): void {
  const i = key - 1
  if (i >= 0) {
    const [removed] = content.value.splice(key, 1)
    content.value.splice(i, 0, removed)
  }
}

function down(key: number): void {
  const i = key + 1
  if (i < content.value.length) {
    const [removed] = content.value.splice(key, 1)
    content.value.splice(i, 0, removed)
  }
}

function upFontSize(key: number): void {
  const temp = getStyle(key, 'fontSize', '12')
  content.value[key].style = { ...(content.value[key].style || {}), fontSize: `${parseInt(temp) + 1}px` }
}

function downFontSize(key: number): void {
  const temp = getStyle(key, 'fontSize', '12')
  content.value[key].style = { ...(content.value[key].style || {}), fontSize: `${parseInt(temp) - 1}px` }
}

function getStyle(key: number, name: string, defValue: string): string {
  let style = content.value[key].style
  if (style === undefined) {
    style = {}
    content.value[key].style = style
  }
  let temp = style[name]
  if (temp === undefined) {
    temp = defValue
    style[name] = defValue
  } else {
    temp = temp.toLowerCase()
  }
  return temp.replace(';', '').replace('px', '')
}

function getContent(): string {
  return JSON.stringify(content.value)
}

defineExpose({ saveImage, getContent })
</script>

<style scoped>
.item-wrapper {
  border: 1px solid var(--line-strong);
  width: 310px;
  max-height: 550px;
  overflow-x: hidden;
  overflow-y: auto;
  padding: var(--space-3) var(--space-2);
  border-radius: var(--radius-lg);
}

.item {
  position: relative;
  overflow: hidden;
  text-align: left;
  border: 1px solid var(--surface-card);
}

.item-t {
  min-height: 30px;
  font-size: var(--font-xs);
  line-height: 150%;
  margin: var(--space-1) 0;
}

.item-i {
  margin: var(--space-1) 0;
}

.item-i img {
  padding: 0;
  margin: 0;
  display: block;
  border: none;
}

.item:hover {
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-lg);
}

.item:hover .item-t-bar {
  display: flex;
}

.item-t-bar {
  display: none;
  position: absolute;
  background-color: var(--state-danger);
  opacity: 0.9;
  width: 100%;
  color: var(--text-inverse);
  z-index: 999;
  overflow: hidden;

  li {
    list-style: none;
    float: right;
    line-height: 30px;
    font-size: var(--font-xs);
    padding: 0 var(--space-1);
    cursor: pointer;

    &.float-left {
      float: left;
    }
  }
}
</style>
