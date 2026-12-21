<template>
  <section class="dashboard-article">
    <header class="header">
      <span>最新图文</span>
      <router-link to="/" class="more">更多</router-link>
    </header>
    <ul>
      <li v-for="(item, index) in articles" :key="index">
        <img class="article-img" src="@/assets/avatar.jpg" alt="封面" />
        <dl class="article-content">
          <dt><router-link to="/" class="title-link">{{ item.title }}</router-link></dt>
          <dd class="time"><span>已发表</span>{{ item.time }}</dd>
          <dd>{{ item.stats }}</dd>
        </dl>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：工作台最新图文列表
 */
const articles = [
  {
    title: '个税法二审起征点仍为5000元，但有一个新变化',
    time: '2018-08-16 12:20:10',
    stats: '推荐 6   阅读 29   评论 0   转发 0   收藏 6'
  },
  {
    title: '个税法二审起征点仍为5000元，但有一个新变化',
    time: '2018-08-16 12:20:10',
    stats: '推荐 6   阅读 29   评论 0   转发 0   收藏 6'
  }
]
</script>

<style lang="scss" scoped>
.dashboard-article {
  background-color: var(--surface-card);
  border: 1px solid var(--line);
  margin-top: var(--space-2);

  .header {
    display: flex;
    justify-content: space-between;
    color: var(--text-title);
    font-size: var(--font-base);
    height: 40px;
    line-height: 40px;
    padding: 0 var(--space-3);
    background-color: var(--surface-hover);
    border-bottom: 1px solid var(--line);

    .more {
      color: var(--brand);
    }
  }

  li {
    overflow: hidden;
    padding: var(--space-3) var(--space-1);
    margin: 0 var(--space-2);
    border-top: 1px solid var(--surface-page);

    &:first-child {
      border: none;
    }
  }

  .article-img {
    float: left;
    width: 150px;
    height: 85px;
    object-fit: cover;
    border-radius: var(--radius-sm);
  }

  .article-content {
    margin-left: 160px;
    text-align: left;

    dt {
      color: var(--text-title);
      font-size: var(--font-base);
      margin: var(--space-1) 0;

      .title-link {
        color: var(--text-title);
      }
    }

    .time {
      margin-bottom: var(--space-2);

      span {
        color: var(--brand);
        margin-right: var(--space-2);
      }
    }

    dd {
      font-size: var(--font-xs);
      margin: var(--space-1) 0;
      color: var(--text-caption);
    }
  }
}
</style>
