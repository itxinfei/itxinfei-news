/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：侧边栏菜单配置（与原 Vue2 工程 constants/menus.js 一致）
 */
// 菜单项图标使用 Element Plus 图标组件名（见 components/MenuIcon.vue 映射表）
export interface MenuNode {
  title: string
  path: string
  icon?: string
  children?: MenuNode[]
}

// 导出菜单数据
export const MenuData: MenuNode[] = [
  {
    title: '首页',
    path: '/index',
    icon: 'HomeFilled'
  },
  {
    title: '内容管理',
    path: '/article',
    icon: 'EditPen',
    children: [
      { title: '图文数据', path: '/material/data' },
      { title: '发布文章', path: '/article/publish' },
      { title: '内容列表', path: '/article/list' },
      { title: '素材管理', path: '/material/list' }
    ]
  },
  {
    title: '粉丝管理',
    path: '/fans',
    icon: 'User',
    children: [
      { title: '粉丝概况', path: '/fans/index' },
      { title: '粉丝画像', path: '/fans/info' },
      { title: '粉丝列表', path: '/fans/list' }
    ]
  },
  { title: '账户信息', path: '/user/center', icon: 'Setting' }
]
