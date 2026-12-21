<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：工作台「最新图文」列表卡片
-->
<template>
  <section class="dashboard-article">
    <header class="header">
      <span>最新图文</span>
      <a href="javascript:;" class="more" @click="noAction">更多</a>
    </header>
    <ul>
      <li v-for="(item, index) in articleList" :key="index">
        <img class="article-img" src="@/assets/avatar.jpg" alt="文章封面" />
        <dl class="article-content">
          <dt><a href="javascript:;" @click="noAction">{{ item.title }}</a></dt>
          <dd class="time"><span>已发表</span>{{ item.pubdate }}</dd>
          <dd>{{ item.stats }}</dd>
        </dl>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
interface ArticleEntry {
  title: string
  pubdate: string
  stats: string
}

// 工作台占位数据（与原工程一致，为静态展示内容）
const articleList: ArticleEntry[] = [
  {
    title: '个税法二审起征点仍为5000元，但有一个新变化',
    pubdate: '2018-08-16 12:20:10',
    stats: '推荐 6   阅读 29   评论 0   转发 0   收藏 6'
  },
  {
    title: '个税法二审起征点仍为5000元，但有一个新变化',
    pubdate: '2018-08-16 12:20:10',
    stats: '推荐 6   阅读 29   评论 0   转发 0   收藏 6'
  }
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
      width: var(--cover-w);
      height: var(--cover-h);
      object-fit: cover;
    }

    .article-content {
      margin-left: calc(var(--cover-w) + var(--space-4));
      text-align: left;

      dt {
        color: var(--text-title);
        font-size: var(--font-small);
        margin: var(--space-1) 0;
      }

      .time {
        margin-bottom: var(--space-2);

        span {
          color: var(--state-info);
          margin-right: var(--space-2);
        }
      }

      dd {
        font-size: var(--font-caption);
        margin: var(--space-1) 0;
        color: var(--text-caption);
      }
    }
  }
}
</style>
