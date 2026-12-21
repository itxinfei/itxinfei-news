<template>
  <div>
    <CommEditor ref="editorRef" :fileds="fileds" title="敏感词" :table="params.name" :submit-success="loadData" />
    <SearchTool @change-param="changeParam" />
    <SearchResult
      :list="list"
      :fileds="fileds"
      :total="total"
      :table="params.name"
      :page-size="params.size"
      :change-page="changePage"
    />
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：敏感词设置，通用 CRUD 列表
 */
import { ref, onMounted } from 'vue'
import CommEditor, { type EditorField } from '@/components/CommEditor.vue'
import SearchTool from '@/components/SearchTool.vue'
import SearchResult from '@/components/SearchResult.vue'
import { useCrudList } from '@/composables/useCrudList'
import DateUtil from '@/utils/date'

const { list, total, params, loadData, changeParam, changePage } = useCrudList('AD_SENSITIVE')

const editorRef = ref<InstanceType<typeof CommEditor>>()

const fileds: EditorField[] = [
  {
    name: 'sensitives',
    label: '敏感词',
    type: 'input',
    placeholder: '请输入敏感词',
    list: true,
    rule: [
      { required: true, message: '请输入敏感词', trigger: 'blur' },
      { min: 2, max: 8, message: '敏感词在2~8个字符', trigger: 'blur' }
    ]
  },
  { name: 'created_time', label: '创建时间', type: 'hidden', list: true, value: DateUtil.format13HH(Date.now()) }
]

onMounted(() => {
  loadData()
})
</script>
