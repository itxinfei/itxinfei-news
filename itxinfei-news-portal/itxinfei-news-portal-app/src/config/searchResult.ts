/**
 * 搜索结果频道配置。对齐源项目 src/pages/search_result/config.js。
 * 颜色走 token，此处只保留频道定义与尺寸。
 */
import type { SearchTabConfig } from '@/api'

export const searchResultConfig: SearchTabConfig = {
  tabTitles: [
    { title: '综合', id: '__all__' },
    { title: '文章', id: 'article' },
    { title: '图片', id: 'image' },
    { title: '动态', id: 'dynamic' },
    { title: '用户', id: 'user' },
    { title: '作者', id: 'author' },
  ],
  tabStyles: {
    width: 160,
    height: 80,
    fontSize: 26,
  },
}

export default searchResultConfig
