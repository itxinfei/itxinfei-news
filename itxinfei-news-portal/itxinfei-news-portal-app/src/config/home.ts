/**
 * 主页频道配置。对齐源项目 src/pages/home/config.js。
 * 颜色走 token，此处只保留频道定义与尺寸。
 */
import type { TabConfig } from '@/api'

export const homeConfig: TabConfig = {
  tabTitles: [
    { title: '动态', id: '__dyna__' },
    { title: '推荐', id: '__all__' },
    { title: 'JAVA', id: 1 },
    { title: 'Python', id: 2 },
    { title: 'VUE', id: 3 },
    { title: 'WEEX', id: 4 },
    { title: '大数据', id: 5 },
    { title: 'Docker', id: 6 },
    { title: '其它', id: 0 },
  ],
  tabStyles: {
    width: 160,
    height: 80,
    fontSize: 26,
  },
}

export default homeConfig
