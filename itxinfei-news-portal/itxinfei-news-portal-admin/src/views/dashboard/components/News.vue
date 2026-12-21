<template>
  <section class="dashboard-article">
    <header class="header">
      <span>动态</span>
      <router-link to="/" class="more">更多</router-link>
    </header>
    <ul>
      <li v-for="(item, index) in news" :key="index">
        <img class="article-img" src="@/assets/avatar.jpg" alt="头像" />
        <dl class="article-content">
          <dt><router-link to="/" class="title-link">{{ item.text }}</router-link></dt>
          <dd>{{ item.time }}</dd>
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
 * 描述：工作台动态列表
 */
const news = [
  { text: '林东东 在 Ant Design Pro 发布了 评论', time: '三天前' },
  { text: '周星星 收藏了 项目管理感悟（五）', time: '三天前' },
  { text: '林东东 在 Ant Design Pro 发布了 评论', time: '三天前' }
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
    width: 50px;
    height: 50px;
    border-radius: 50%;
    object-fit: cover;
  }

  .article-content {
    margin-left: 60px;
    text-align: left;

    dt {
      color: var(--text-title);
      font-size: var(--font-base);
      margin: var(--space-1) 0;

      .title-link {
        color: var(--brand);
      }
    }

    dd {
      font-size: var(--font-base);
      margin: var(--space-1) 0;
      color: var(--text-caption);
    }
  }
}
</style>
