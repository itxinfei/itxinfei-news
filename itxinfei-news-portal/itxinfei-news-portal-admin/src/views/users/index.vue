<template>
  <div>
    <CommEditor ref="editorRef" :fileds="fileds" title="用户" :table="params.name" :submit-success="loadData" />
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
 * 描述：用户列表，通用 CRUD 列表
 */
import { ref, onMounted } from 'vue'
import CommEditor, { type EditorField } from '@/components/CommEditor.vue'
import SearchTool from '@/components/SearchTool.vue'
import SearchResult from '@/components/SearchResult.vue'
import { useCrudList } from '@/composables/useCrudList'
import DateUtil from '@/utils/date'

const { list, total, params, loadData, changeParam, changePage, changeStatus } = useCrudList('AP_USER')

const editorRef = ref<InstanceType<typeof CommEditor>>()

const fileds: EditorField[] = [
  {
    name: 'name',
    label: '用户名',
    type: 'input',
    placeholder: '请输入用户名',
    list: true,
    rule: [
      { required: true, message: '请输入用户名', trigger: 'blur' },
      { min: 5, max: 20, message: '用户名在5~20个字符', trigger: 'blur' }
    ]
  },
  { name: 'password', label: '密码', type: 'input', placeholder: '请输入密码' },
  { name: 'phone', label: '手机号', type: 'input', placeholder: '请输入手机号', list: true },
  { name: 'sex', label: '性别', type: 'radio', list: true, value: 1, radios: [{ value: 0, label: '男' }, { value: 1, label: '女' }, { value: 2, label: '未知' }] },
  { name: 'is_certification', label: '实名认证', type: 'radio', list: true, value: 0, radios: [{ value: 0, label: '否' }, { value: 1, label: '是' }] },
  { name: 'is_identity_authentication', label: '身份认证', type: 'radio', list: true, value: 0, radios: [{ value: 0, label: '否' }, { value: 1, label: '是' }] },
  { name: 'status', label: '账号状态', type: 'radio', list: true, value: 0, radios: [{ value: 0, label: '正常' }, { value: 1, label: '锁定' }] },
  { name: 'flag', label: '用户标识', type: 'radio', list: true, value: 0, radios: [{ value: 0, label: '普通用户' }, { value: 1, label: '自媒体人' }, { value: 2, label: '大V' }] },
  { name: 'created_time', label: '注册时间', type: 'hidden', list: true, value: DateUtil.format13HH(Date.now()) }
]

function viewData(item: Record<string, unknown>): void {
  editorRef.value?.view(item)
}

onMounted(() => {
  loadData()
})
</script>
