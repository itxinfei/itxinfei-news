<template>
  <div>
    <CommEditor ref="editorRef" :fileds="fileds" title="频道" :table="params.name" :submit-success="loadData" />
    <SearchTool @change-param="changeParam" />
    <SearchResult
      ref="resultRef"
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
 * 描述：频道管理，通用 CRUD 列表
 */
import { ref, onMounted } from 'vue'
import CommEditor, { type EditorField } from '@/components/CommEditor.vue'
import SearchTool from '@/components/SearchTool.vue'
import SearchResult from '@/components/SearchResult.vue'
import { useCrudList } from '@/composables/useCrudList'
import DateUtil from '@/utils/date'

const { list, total, params, loadData, changeParam, changePage, changeStatus } = useCrudList('AD_CHANNEL')

const editorRef = ref<InstanceType<typeof CommEditor>>()
const resultRef = ref<InstanceType<typeof SearchResult>>()

const fileds: EditorField[] = [
  {
    name: 'name',
    label: '频道名称',
    type: 'input',
    placeholder: '请输入频道名称',
    rule: [
      { required: true, message: '请输入频道名称', trigger: 'blur' },
      { min: 2, max: 4, message: '频道名称在2~4个字符', trigger: 'blur' }
    ]
  },
  { name: 'description', label: '频道描述', type: 'input', placeholder: '请输入描述信息' },
  { name: 'is_default', label: '默认频道', type: 'radio', value: 0, radios: [{ value: 0, label: '否' }, { value: 1, label: '是' }] },
  { name: 'status', label: '是否有效', type: 'radio', value: 1, radios: [{ value: 0, label: '否' }, { value: 1, label: '是' }] },
  { name: 'ord', label: '排序', type: 'number', value: 0 },
  { name: 'created_time', label: '创建时间', type: 'hidden', value: DateUtil.format13HH(Date.now()) }
]

function viewData(item: Record<string, unknown>): void {
  editorRef.value?.view(item)
}

function addData(): void {
  editorRef.value?.add()
}

onMounted(() => {
  loadData()
})
</script>
