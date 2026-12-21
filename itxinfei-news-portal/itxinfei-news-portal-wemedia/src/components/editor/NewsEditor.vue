<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：文章内容块编辑器（文字块 / 图片块的增删改、样式与排序，父组件通过 ref 调 setContent / saveImage / getContent）
-->
<template>
  <div class="item-wapper">
    <div v-for="(item, key) in content" :key="key" class="item">
      <ul class="item-t-bar">
        <li title="删除" @click="deleteItem(key)">
          <el-icon><Delete /></el-icon>
        </li>
        <li v-if="item.type === 'text'" title="恢复样式" @click="clearStyle(key)">
          <el-icon><RefreshLeft /></el-icon>
        </li>
        <li v-if="item.type === 'text'" title="编辑内容" @click="enditorText(key)">
          <el-icon><Edit /></el-icon>
        </li>
        <li v-if="item.type === 'image'" title="重新选择" @click="editImg(key)">
          <el-icon><Picture /></el-icon>
        </li>
        <li v-if="item.type === 'text'" title="加粗" @click="bold(key)">
          <el-icon><EditPen /></el-icon>
        </li>
        <li title="上移" @click="up(key)">
          <el-icon><Top /></el-icon>
        </li>
        <li title="下移" @click="down(key)">
          <el-icon><Bottom /></el-icon>
        </li>
        <li v-if="item.type === 'text'" title="加大字号" @click="upFontSize(key)">
          <el-icon><ZoomIn /></el-icon>
        </li>
        <li v-if="item.type === 'text'" title="减小字号" @click="downFontSize(key)">
          <el-icon><ZoomOut /></el-icon>
        </li>
        <li class="left" title="添加文字" @click="addText(key)">
          <el-icon><DocumentAdd /></el-icon>
        </li>
        <li class="left" title="添加图片" @click="addImg(key)">
          <el-icon><PictureFilled /></el-icon>
        </li>
      </ul>
      <div v-if="item.type === 'text'" class="item-t" :style="item.style">{{ item.value }}</div>
      <div v-if="item.type === 'image'" class="item-i">
        <img class="item-img" :src="item.value" alt="内容图片" />
      </div>
    </div>

    <el-dialog v-model="controller.dialogTextVisible" :title="controller.editorTitle" width="420px">
      <el-form>
        <el-input
          v-model="controller.editorText"
          type="textarea"
          :rows="5"
          placeholder="请输入内容"
        />
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="saveText('cancel')">取 消</el-button>
          <el-button type="primary" @click="saveText('ok')">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Delete,
  RefreshLeft,
  Edit,
  Picture,
  EditPen,
  Top,
  Bottom,
  ZoomIn,
  ZoomOut,
  DocumentAdd,
  PictureFilled
} from '@element-plus/icons-vue'

/** 内容块：文字块或图片块 */
interface ContentBlock {
  type: 'text' | 'image'
  value: string
  style?: Record<string, string>
}

const props = withDefaults(
  defineProps<{
    datas?: ContentBlock[]
  }>(),
  {
    datas: () => [
      {
        type: 'text',
        value: '请输入文章内容...'
      }
    ]
  }
)

const emit = defineEmits<{
  (e: 'addImg', payload: { key: number; type: 'add' | 'edit' }): void
}>()

const content = ref<ContentBlock[]>([])
const controller = reactive({
  editorKey: 0,
  editorTitle: '',
  editorText: '',
  dialogTextVisible: false
})

const text = {
  addText: '添加文字',
  editText: '编辑文字'
}

/** 初始化 / 回显内容 */
function setContent(data: ContentBlock[] | unknown[]): void {
  const blocks = data as ContentBlock[]
  if (blocks.length > 0) {
    content.value = blocks
  } else {
    content.value = props.datas
  }
}

/** 删除内容块 */
function deleteItem(key: number): void {
  if (content.value.length > 1) {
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
  } else {
    ElMessage({ type: 'warning', message: '不能全部删除内容，请编辑！' })
  }
}

/** 恢复文字块默认样式 */
function clearStyle(key: number): void {
  getStyle(key, 'fontWeight', 'normal')
  content.value[key].style = {}
}

/** 重新选择图片 */
function editImg(key: number): void {
  emit('addImg', { key, type: 'edit' })
}

/** 添加图片 */
function addImg(key: number): void {
  emit('addImg', { key, type: 'add' })
}

/** 添加文字 */
function addText(key: number): void {
  controller.editorTitle = text.addText
  controller.editorKey = key
  controller.editorText = ''
  controller.dialogTextVisible = true
}

/** 编辑文字 */
function enditorText(key: number): void {
  controller.editorTitle = text.editText
  controller.editorKey = key
  controller.editorText = content.value[key].value
  controller.dialogTextVisible = true
}

/** 保存图片（父组件在素材弹层确定后调用） */
function saveImage(data: { key: number; type: 'add' | 'edit' }, image: string): void {
  if (data.type === 'add') {
    const value: ContentBlock = {
      type: 'image',
      value: image
    }
    content.value.splice(data.key, 0, value)
  } else {
    content.value[data.key].type = 'image'
    content.value[data.key].value = image
  }
}

/** 保存编辑 / 新增的文字 */
function saveText(button: string): void {
  if (button === 'ok') {
    if (controller.editorText !== '') {
      if (controller.editorTitle === text.editText) {
        content.value[controller.editorKey].value = controller.editorText
        controller.dialogTextVisible = false
      } else {
        content.value.splice(controller.editorKey, 0, {
          type: 'text',
          value: controller.editorText
        })
        controller.dialogTextVisible = false
      }
    } else {
      alert('文字内容不能为空！')
    }
  } else {
    controller.dialogTextVisible = false
  }
}

/** 加粗切换 */
function bold(key: number): void {
  const temp = getStyle(key, 'fontWeight', 'normal')
  const next = temp !== 'bold' ? 'bold' : 'normal'
  content.value[key].style = { ...(content.value[key].style ?? {}), fontWeight: next }
}

/** 上移 */
function up(key: number): void {
  const i = key - 1
  if (i >= 0) {
    const [moved] = content.value.splice(key, 1)
    content.value.splice(i, 0, moved as ContentBlock)
  }
}

/** 下移 */
function down(key: number): void {
  const i = key + 1
  if (i < content.value.length) {
    const [moved] = content.value.splice(key, 1)
    content.value.splice(i, 0, moved as ContentBlock)
  }
}

/** 加大字号 */
function upFontSize(key: number): void {
  const temp = getStyle(key, 'fontSize', '12')
  content.value[key].style = {
    ...(content.value[key].style ?? {}),
    fontSize: parseInt(temp, 10) + 1 + 'px'
  }
}

/** 减小字号 */
function downFontSize(key: number): void {
  const temp = getStyle(key, 'fontSize', '12')
  content.value[key].style = {
    ...(content.value[key].style ?? {}),
    fontSize: parseInt(temp, 10) - 1 + 'px'
  }
}

/** 获取一个样式值（缺省时写入默认值） */
function getStyle(key: number, name: string, defValue: string): string {
  const block = content.value[key]
  if (!block.style) {
    block.style = {}
  }
  let temp = block.style[name]
  if (temp === undefined) {
    temp = defValue
    block.style[name] = defValue
  } else {
    temp = temp.toLowerCase()
  }
  return temp.replace(';', '').replace('px', '')
}

/** 导出内容为 JSON 字符串 */
function getContent(): string {
  return JSON.stringify(content.value)
}

defineExpose({ setContent, saveImage, getContent })
</script>

<style lang="scss" scoped>
.item-wapper {
  border: var(--border-width) solid var(--line-strong);
  width: 310px;
  max-height: 550px;
  overflow-x: hidden;
  overflow-y: auto;
  padding: var(--space-4) var(--space-2);
  border-radius: var(--radius-lg);

  .item {
    position: relative;
    overflow: hidden;
    text-align: left;
    border: var(--border-width) solid var(--surface-card);

    .item-t {
      min-height: var(--space-5);
      font-size: var(--font-caption);
      line-height: 150%;
      margin: var(--space-1) 0;
      word-break: break-all;
    }

    .item-i {
      margin: var(--space-1) 0;

      .item-img {
        max-width: 290px;
        padding: 0;
        margin: 0;
        display: block;
        border: none;
      }
    }

    &:hover {
      border: var(--border-width) solid var(--line-strong);
      border-radius: var(--radius-lg);

      .item-t-bar {
        display: flex;
      }
    }
  }

  .item-t-bar {
    display: none;
    position: absolute;
    background-color: var(--brand);
    opacity: 0.9;
    width: 100%;
    color: var(--text-inverse);
    z-index: 999;
    overflow: hidden;
    padding: 0;
    margin: 0;

    li {
      list-style: none;
      float: right;
      line-height: var(--space-5);
      background-color: var(--brand);
      font-size: var(--font-caption);
      padding: 0 var(--space-1);
      cursor: pointer;

      &.left {
        float: left;
      }

      &:hover {
        opacity: 0.8;
      }
    }
  }
}
</style>
