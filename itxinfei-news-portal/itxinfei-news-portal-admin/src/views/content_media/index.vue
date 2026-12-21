<template>
  <div>
    <CommEditor ref="editorRef" :fileds="fileds" title="内容" :table="params.name" :submit-success="loadData" />
    <SearchTool @change-param="changeParam" />
    <SearchResult
      :list="list"
      :fileds="fileds"
      :total="total"
      :table="params.name"
      :page-size="params.size"
      :change-page="changePage"
      :change-status="changeStatus"
      :view-data="viewData"
    />
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：媒体内容审核，通用 CRUD 列表
 */
import { ref, onMounted } from 'vue'
import CommEditor, { type EditorField } from '@/components/CommEditor.vue'
import SearchTool from '@/components/SearchTool.vue'
import SearchResult from '@/components/SearchResult.vue'
import { useCrudList } from '@/composables/useCrudList'
import DateUtil from '@/utils/date'

const { list, total, params, loadData, changeParam, changePage, changeStatus } = useCrudList('WM_NEWS')

const editorRef = ref<InstanceType<typeof CommEditor>>()

const fileds: EditorField[] = [
  {
    name: 'title',
    label: '标题',
    type: 'input',
    placeholder: '请输入标题',
    list: true,
    rule: [
      { required: true, message: '请输入标题', trigger: 'blur' },
      { min: 10, max: 20, message: '标题在10~50个字符', trigger: 'blur' }
    ]
  },
  { name: 'author_name', label: '作者', type: 'input', list: true },
  { name: 'type', label: '类型', type: 'radio', list: true, value: 0, radios: [{ value: 0, label: '无图' }, { value: 1, label: '单图' }, { value: 2, label: '多图' }] },
  { name: 'label', label: '标签', type: 'input', list: true },
  { name: 'publish_time', label: '定时时间', type: 'input', list: true },
  { name: 'created_time', label: '创建时间', type: 'hidden', list: true, value: DateUtil.format13HH(Date.now()) },
  { name: 'submited_time', label: '提交时间', type: 'hidden', list: true, value: DateUtil.format13HH(Date.now()) }
]

function viewData(item: Record<string, unknown>): void {
  editorRef.value?.view(item)
}

onMounted(() => {
  loadData()
})
</script>
