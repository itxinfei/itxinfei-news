<template>
  <section class="filter">
    <div class="filter-container">
      <el-form>
        <el-form-item label="审核状态：" label-width="110px">
          <a
            v-for="item in stateList"
            :key="item.value"
            href="javascript:;"
            :class="['state_label', item.value === selectState.value ? 'active' : '']"
            @click="changeState(item)"
          >
            {{ item.label }}
          </a>
        </el-form-item>
      </el-form>
    </div>
  </section>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：审核状态筛选工具
 */
import { reactive } from 'vue'

const emit = defineEmits<{
  changeParam: [param: { status: number }]
}>()

const stateList = [
  { label: '待审核', value: 1 },
  { label: '审核通过', value: 9 },
  { label: '审核失败', value: 2 }
]

const selectState = reactive({ label: '待审核', value: 1 })

function changeState(state: { label: string; value: number }): void {
  selectState.label = state.label
  selectState.value = state.value
  emit('changeParam', { status: state.value })
}
</script>

<style lang="scss" scoped>
.filter {
  background-color: var(--surface-card);
  text-align: left;
  border: 1px solid var(--line);

  .filter-container {
    .el-form {
      padding: var(--space-4) var(--space-4) 0;
      overflow: hidden;

      .el-form-item {
        margin: var(--space-5) 0;
      }
    }
  }
}

.state_label {
  float: left;
  padding-right: var(--space-6);
  font-size: var(--font-base);
  color: var(--text-title);
}

.active {
  color: var(--brand);
}
</style>
