<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：数据列表演示表格（原工程存量组件，保留迁移）
-->
<template>
  <div class="table-content">
    <header>数据列表</header>
    <el-table :data="tableData" border class="data-table">
      <el-table-column prop="date" label="日期" width="180" />
      <el-table-column prop="name" label="姓名" width="180" />
      <el-table-column prop="address" label="地址" />
    </el-table>
  </div>
</template>

<script setup lang="ts">
interface TableRow {
  date: string
  name: string
  address: string
}

// 演示数据（与原工程一致）
const tableData: TableRow[] = [
  { date: '2016-05-02', name: '王小虎', address: '上海市普陀区金沙江路 1518 弄' },
  { date: '2016-05-04', name: '王小虎', address: '上海市普陀区金沙江路 1517 弄' },
  { date: '2016-05-01', name: '王小虎', address: '上海市普陀区金沙江路 1519 弄' },
  { date: '2016-05-03', name: '王小虎', address: '上海市普陀区金沙江路 1516 弄' }
]
</script>

<style lang="scss" scoped>
.table-content {
  padding: 0 var(--space-6);

  .data-table {
    width: 100%;
  }

  header {
    margin: var(--space-5) 0;
    font-size: var(--font-small);
  }

  .el-table {
    margin-bottom: var(--space-6);
  }
}
</style>
