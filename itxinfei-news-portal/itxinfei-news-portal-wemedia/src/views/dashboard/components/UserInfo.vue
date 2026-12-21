<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：工作台账号信息卡片（粉丝数 / 累计阅读量 / 累计评论数）
-->
<template>
  <section class="dashboard-user">
    <el-row>
      <el-col :span="15">
        <dl class="user-info">
          <dd class="user-avatar"><img src="@/assets/avatar.jpg" alt="账号头像" /></dd>
          <dt>心飞头条官方账号</dt>
          <dd class="tips">视频发布</dd>
        </dl>
      </el-col>
      <el-col :span="3">
        <div class="num">222</div>
        <div class="text">粉丝数</div>
      </el-col>
      <el-col :span="3">
        <div class="num">333</div>
        <div class="text">累计阅读量</div>
      </el-col>
      <el-col :span="3">
        <div class="num">444</div>
        <div class="text">累计评论数</div>
      </el-col>
    </el-row>
  </section>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
.dashboard-user {
  background-color: var(--surface-card);
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius-lg);
  padding: var(--space-2);

  .user-info {
    text-align: left;
    padding: var(--space-2);
    overflow: hidden;

    dt {
      font-size: var(--font-small);
      margin: var(--space-1) 0 var(--space-1) var(--space-6);
    }

    .tips {
      margin-left: var(--space-6);
      font-size: var(--font-caption);
      color: var(--text-caption);
    }

    .user-avatar {
      vertical-align: middle;
      font-size: 0;
      float: left;

      img {
        width: var(--avatar-lg);
        height: var(--avatar-lg);
        border-radius: 50%;
      }
    }
  }

  .num {
    color: var(--text-title);
    font-size: var(--font-xl);
  }

  .text {
    color: var(--text-caption);
    font-size: var(--font-caption);
    margin-top: var(--space-1);
  }

  .el-col-3 {
    border-right: var(--border-width) solid var(--line);
    margin-top: var(--space-3);
    text-align: center;

    &:last-child {
      border-right: none;
    }
  }
}
</style>
