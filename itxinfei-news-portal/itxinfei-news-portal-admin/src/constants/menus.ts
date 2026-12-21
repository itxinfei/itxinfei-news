/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：侧栏菜单数据
 */

export interface MenuItem {
  title: string
  path: string
  icon?: string
  children?: MenuItem[]
}

export const MenuData: MenuItem[] = [
  {
    title: '首页',
    path: '/index',
    icon: 'HomeFilled'
  },
  {
    title: '用户管理',
    path: '/auth',
    icon: 'User',
    children: [
      { title: '用户列表', path: '/users/index' },
      { title: '用户审核', path: '/auth/index' }
    ]
  },
  {
    title: '图文管理',
    path: '/article',
    icon: 'EditPen',
    children: [
      { title: '频道管理', path: '/channel/index' },
      { title: '内容管理', path: '/content/index' },
      { title: '爬虫审核', path: '/content/auth_crawler' },
      { title: '媒体审核', path: '/content/auth_media' },
      { title: '敏感词设置', path: '/sensitive/index' }
    ]
  },
  {
    title: '数据统计',
    path: '/fans',
    icon: 'DataLine',
    children: [
      { title: '网站统计', path: '/fans/index' },
      { title: '内容统计', path: '/fans/info' }
    ]
  },
  {
    title: '系统管理',
    path: '/user/center',
    icon: 'Setting',
    children: [
      { title: '账号管理', path: '/user/center' },
      { title: '角色管理', path: '/fans/info' },
      { title: '权限管理', path: '/fans/info' },
      { title: '操作日志', path: '/fans/info' }
    ]
  },
  {
    title: '心飞大屏',
    path: '/screen',
    icon: 'FullScreen'
  }
]
