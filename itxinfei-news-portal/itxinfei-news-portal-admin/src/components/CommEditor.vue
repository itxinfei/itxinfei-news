<template>
  <el-dialog :title="titleText" :model-value="dialogVisible" @update:model-value="onVisibleChange" width="520px">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
      <template v-for="item in fileds" :key="item.name">
        <el-form-item v-if="item.type === 'input'" :label="item.label" :prop="item.name">
          <el-input v-model="form[item.name]" :disabled="disable" :placeholder="item.placeholder" autocomplete="off" />
        </el-form-item>
        <el-form-item v-else-if="item.type === 'number'" :label="item.label" :prop="item.name">
          <el-input-number v-model="form[item.name]" :disabled="disable" :step="1" />
        </el-form-item>
        <el-form-item v-else-if="item.type === 'select'" :label="item.label" :prop="item.name">
          <el-select v-model="form[item.name]" :disabled="disable" :placeholder="item.placeholder">
            <el-option v-for="opt in item.options" :key="opt.value" :label="opt.label" :value="opt.value" />
          </el-select>
        </el-form-item>
        <el-form-item v-else-if="item.type === 'radio'" :label="item.label" :prop="item.name">
          <el-radio-group v-model="form[item.name]" :disabled="disable">
            <el-radio v-for="opt in item.radios" :key="opt.value" :value="opt.value">{{ opt.label }}</el-radio>
          </el-radio-group>
        </el-form-item>
      </template>
    </el-form>
    <template #footer>
      <el-button v-if="disable" @click="close">关 闭</el-button>
      <template v-else>
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" @click="submit">确 定</el-button>
      </template>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：通用表单弹窗，依据 fileds 配置渲染新增/编辑/查看，统一走 updateData 提交
 */
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { updateData } from '@/api/common'
import type { UpdateParams } from '@/api/types'

/** 字段配置 */
export interface EditorField {
  name: string
  label: string
  type: 'input' | 'number' | 'select' | 'radio' | 'hidden'
  placeholder?: string
  value?: unknown
  rule?: FormRules[string]
  options?: { value: unknown; label: string }[]
  radios?: { value: unknown; label: string }[]
  /** 是否在列表中显示该列 */
  list?: boolean
}

const props = defineProps<{
  title: string
  fileds: EditorField[]
  table: string
  submitSuccess?: () => void
}>()

const formRef = ref<FormInstance>()
const dialogVisible = ref(false)
const disable = ref(false)
const model = ref<'add' | 'edit' | 'view'>('add')
const entry = ref<Record<string, unknown>>({})
const form = reactive<Record<string, unknown>>({})
const rules = reactive<FormRules>({})

const titleText = computed(() => {
  const action = model.value === 'add' ? '新增' : model.value === 'view' ? '查看' : '修改'
  return `${action} - ${props.title}`
})

/** 初始化表单数据 */
function refresh(): void {
  for (const key of Object.keys(form)) {
    delete form[key]
  }
  for (const key of Object.keys(rules)) {
    delete rules[key]
  }
  for (const tmp of props.fileds) {
    if (tmp.rule) {
      rules[tmp.name] = tmp.rule
    }
    let val = tmp.value
    if (entry.value && entry.value[tmp.name] !== undefined) {
      val = entry.value[tmp.name]
    }
    if (typeof val === 'boolean') {
      val = val ? 1 : 0
    }
    form[tmp.name] = val
  }
}

function onVisibleChange(val: boolean): void {
  dialogVisible.value = val
}

function close(): void {
  dialogVisible.value = false
}

function add(): void {
  dialogVisible.value = true
  entry.value = {}
  model.value = 'add'
  disable.value = false
  refresh()
}

function edit(item: Record<string, unknown>): void {
  dialogVisible.value = true
  entry.value = item
  model.value = 'edit'
  disable.value = false
  refresh()
}

function view(item: Record<string, unknown>): void {
  disable.value = true
  dialogVisible.value = true
  entry.value = item
  model.value = 'view'
  refresh()
}

async function submit(): Promise<void> {
  if (!formRef.value) return
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  const sets: { filed: string; value: unknown }[] = []
  for (const key of Object.keys(form)) {
    if (form[key]) {
      // 新增或编辑时排除时间字段的修改
      if (model.value === 'add' || (model.value === 'edit' && !key.includes('_time'))) {
        sets.push({ filed: key, value: form[key] })
      }
    }
  }
  const param: UpdateParams = {
    model: model.value,
    name: props.table,
    where: [{ filed: 'id', type: 'eq', value: entry.value.id }],
    sets
  }
  await submitToBack(param)
}

async function submitToBack(param: UpdateParams): Promise<void> {
  const res = await updateData(param)
  if (Number(res.code) === 0) {
    dialogVisible.value = false
    props.submitSuccess?.()
    ElMessage({ type: 'success', message: `${titleText.value}操作成功！` })
  } else {
    ElMessage({ type: 'error', message: (res.error_message as string) || '操作失败' })
  }
}

// 暴露方法供父组件通过 ref 调用
defineExpose({ add, edit, view })
</script>
