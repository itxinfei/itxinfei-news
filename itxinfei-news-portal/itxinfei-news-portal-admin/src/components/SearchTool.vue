<template>
  <section class="filter">
    <div class="filter-container">
      <el-form>
        <el-form-item label-width="100px" label="搜索内容">
          <el-input
            v-model="name"
            placeholder="请输入内容标题"
            class="filter-item"
            clearable
            @keyup.enter="queryData"
          />
          <el-button type="primary" @click="queryData">搜 索</el-button>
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
 * 描述：通用搜索工具，按标题模糊搜索，通知父组件
 */
import { ref } from 'vue'

const emit = defineEmits<{
  changeParam: [param: { filed: string; type: string; value: string }]
}>()

const name = ref('')

function queryData(): void {
  emit('changeParam', { filed: 'title', type: 'like', value: name.value })
}
</script>

<style lang="scss" scoped>
.filter {
  background-color: var(--surface-card);
  text-align: left;
  border: 1px solid var(--line);

  .filter-container {
    .el-form {
      padding: var(--space-4) var(--space-6) 0 0;

      .el-form-item {
        margin: var(--space-5) 0;
      }
    }
  }
}
</style>
