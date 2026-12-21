/**
 * 心飞头条接口配置。
 *
 * 与源项目 src/common/conf.js 同口径：
 *  - services：服务名映射（article/behavior/user/login）
 *  - local：为 true 的走本地相对路径 /<sv>，否则走网关前缀 + 服务名
 *  - urls：接口路径表，get(name) 拼出完整请求地址
 *  - noAction：未实现功能的统一提示（weex modal.toast → uni.showToast）
 */

/** 服务名映射 */
export const services = {
  article: 'ARTICLE',
  behavior: 'BEHAVIOR',
  user: 'USER',
  login: 'LOGIN',
} as const

/** 本地请求服务（走相对路径 /<sv>，由网关/代理转发） */
export const local: Record<string, boolean> = {
  user: true,
  article: true,
  behavior: true,
  login: true,
}

/** 代理前缀 */
export const prefix = {
  server_85: '/server_85',
}

/** 接口路径表 */
export const urls = {
  load: { url: 'api/v1/article/load/', sv: 'article' },
  loadmore: { url: 'api/v1/article/loadmore/', sv: 'article' },
  loadnew: { url: 'api/v1/article/loadnew/', sv: 'article' },
  load_article_info: { url: 'api/v1/article/load_article_info/', sv: 'article' },
  load_article_behavior: { url: 'api/v1/article/load_article_behavior/', sv: 'article' },
  comment_list: { url: 'api/v1/comment/list/', sv: 'article' },
  comment_create: { url: 'api/v1/comment/create/', sv: 'article' },
  comment_like: { url: 'api/v1/comment/like/', sv: 'article' },
  comment_reply: { url: 'api/v1/comment/reply/', sv: 'article' },
  comment_reply_list: { url: 'api/v1/comment/reply/list/', sv: 'article' },
  load_search_history: { url: 'api/v1/article/search/load_search_history/', sv: 'article' },
  del_search: { url: 'api/v1/article/search/del_search/', sv: 'article' },
  clear_search: { url: 'api/v1/article/search/clear_search/', sv: 'article' },
  associate_search: { url: 'api/v1/article/search/associate_search/', sv: 'article' },
  load_hot_keywords: { url: 'api/v1/article/search/load_hot_keywords/', sv: 'article' },
  article_search: { url: 'api/v1/article/search/article_search/', sv: 'article' },
  // behavior
  show_behavior: { url: 'api/v1/behavior/show_behavior/', sv: 'behavior' },
  read_behavior: { url: 'api/v1/behavior/read_behavior/', sv: 'behavior' },
  forward_behavior: { url: 'api/v1/behavior/forward_behavior/', sv: 'behavior' },
  like_behavior: { url: 'api/v1/behavior/like_behavior/', sv: 'behavior' },
  share_behavior: { url: 'api/v1/behavior/share_behavior/', sv: 'behavior' },
  unlike_behavior: { url: 'api/v1/behavior/unlike_behavior/', sv: 'behavior' },
  collection_behavior: { url: 'api/v1/behavior/collection_behavior/', sv: 'behavior' },
  // user
  user_follow: { url: 'api/v1/user/user_follow/', sv: 'user' },
  user_center: { url: 'api/v1/user/user_center/', sv: 'user' },
  user_follows: { url: 'api/v1/user/follows/', sv: 'user' },
  user_fans: { url: 'api/v1/user/fans/', sv: 'user' },
  user_collections: { url: 'api/v1/user/collections/', sv: 'user' },
  user_profile: { url: 'api/v1/user/profile/', sv: 'user' },
  // login
  user_login: { url: 'api/v1/login/login_auth/', sv: 'login' },
} as const

export type UrlName = keyof typeof urls

interface UrlItem {
  url: string
  sv: string
}

/** 拼出服务前缀：本地服务走 /<sv>，否则走网关前缀 + 服务名 */
export function getBase(item: UrlItem): string {
  if (local[item.sv]) {
    return '/' + item.sv
  }
  return prefix.server_85 + '/' + services[item.sv as keyof typeof services]
}

/** 按名称取完整请求地址 */
export function getUrl(name: UrlName): string {
  const tmp = urls[name]
  return getBase(tmp) + '/' + tmp.url
}

/** 未实现功能的统一提示（替代 weex modal.toast） */
export function noAction(): void {
  uni.showToast({ title: '该功能暂未实现', icon: 'none', duration: 3000 })
}
