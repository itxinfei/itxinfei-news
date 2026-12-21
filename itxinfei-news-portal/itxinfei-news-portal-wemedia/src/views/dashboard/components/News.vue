<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：工作台「动态」列表卡片
-->
<template>
  <section class="dashboard-article">
    <header class="header">
      <span>动态</span>
      <a href="javascript:;" class="more" @click="noAction">更多</a>
    </header>
    <ul>
      <li v-for="(item, index) in newsList" :key="index">
        <img class="article-img" src="@/assets/avatar.jpg" alt="用户头像" />
        <dl class="article-content">
          <dt>
            {{ item.user }}
            <template v-if="item.action === 'comment'">
              在 <a href="javascript:;" @click="noAction">{{ item.target }}</a> 发布了 评论
            </template>
            <template v-else>
              收藏了 <a href="javascript:;" @click="noAction">{{ item.target }}</a>
            </template>
          </dt>
          <dd>{{ item.time }}</dd>
        </dl>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
interface NewsEntry {
  user: string
  action: 'comment' | 'collect'
  target: string
  time: string
}

// 工作台占位数据（与原工程一致，为静态展示内容）
const newsList: NewsEntry[] = [
  { user: '林东东', action: 'comment', target: 'Ant Design Pro', time: '三天前' },
  { user: '周星星', action: 'collect', target: '项目管理感悟（五）', time: '三天前' },
  { user: '林东东', action: 'comment', target: 'Ant Design Pro', time: '三天前' }
]

function noAction(): void {
  alert('该功能暂未实现！')
}
</script>

<style lang="scss" scoped>
.dashboard-article {
  background-color: var(--surface-card);
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius-lg);
  margin-top: var(--space-3);

  .header {
    display: flex;
    justify-content: space-between;
    color: var(--text-title);
    font-size: var(--font-small);
    height: var(--space-5);
    line-height: var(--space-5);
    padding: 0 var(--space-4);
    background-color: var(--fill-hover);
    border-bottom: var(--border-width) solid var(--line);

    .more {
      color: var(--state-info);
    }
  }

  li {
    overflow: hidden;
    padding: var(--space-4) var(--space-2);
    margin: 0 var(--space-3);
    border-top: var(--border-width) solid var(--surface-muted);

    &:first-child {
      border: none;
    }

    .article-img {
      float: left;
      width: var(--avatar-lg);
      height: var(--avatar-lg);
      border-radius: 50%;
      object-fit: cover;
    }

    .article-content {
      margin-left: calc(var(--avatar-lg) + var(--space-3));
      text-align: left;

      dt {
        color: var(--text-title);
        font-size: var(--font-small);
        margin: var(--space-1) 0;

        a {
          color: var(--state-info);
        }
      }

      dd {
        font-size: var(--font-small);
        margin: var(--space-1) 0;
        color: var(--text-caption);
      }
    }
  }
}
</style>
