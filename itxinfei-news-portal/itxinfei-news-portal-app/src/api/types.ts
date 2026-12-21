/**
 * 心飞头条接口与页面共享的数据类型。
 * 全量 TypeScript，禁止 any；后端字段先在此定义再消费。
 */

/** 后端统一返回体（code=0 为成功；字段可选，对齐 http 层 BackendResult） */
export interface ApiResult<T = unknown> {
  code?: number
  msg?: string
  message?: string
  error_message?: string
  data?: T
  token?: string
}

/** 文章列表项（home/search_result 转换后的视图模型） */
export interface ArticleItem {
  id: string
  title: string
  comment: number | string
  authorId: string
  source: string
  date: number
  /** 0 无图 / 1 单图 / 2 双图 / 3+ 多图 */
  type: number
  image: string[]
  icon: string
}

/** 文章详情接口返回的正文块 */
export interface ArticleContentBlock {
  type: 'text' | 'image'
  value: string
  style?: string | Record<string, string>
}

/** 文章详情 */
export interface ArticleDetail {
  config: Record<string, unknown>
  content: ArticleContentBlock[]
  author?: {
    avatar?: string
    name?: string
  }
  relatedArticles?: ArticleItem[]
}

/** 文章关系（点赞/收藏/关注等行为态） */
export interface ArticleRelation {
  islike: boolean
  isunlike: boolean
  iscollection: boolean
  isfollow: boolean
  isforward: boolean
}

/** 评论 */
export interface Comment {
  id: string
  author_name?: string
  content: string
  created_time?: string
  likes?: number
  reply?: number
  liked?: boolean
  /** 迁移期附加的前端态 */
  replies?: Reply[]
  showReplies?: boolean
  replying?: boolean
  draft?: string
}

/** 评论回复 */
export interface Reply {
  id: string
  author_name?: string
  content: string
}

/** 搜索历史 */
export interface SearchHistory {
  id: string
  keyword: string
}

/** 联想词 */
export interface AssociateWord {
  associate_words: string
}

/** 热搜词 */
export interface HotKeyword {
  hot_words: string
  type?: string
}

/** 用户中心返回 */
export interface UserCenter {
  follows?: number
  fans?: number
  collections?: number
  user?: UserProfile
}

/** 用户资料 */
export interface UserProfile {
  name?: string
  image?: string
  phone?: string
  sex?: boolean
  isCertification?: boolean
}

/** 关注/粉丝列表项 */
export interface UserListItem {
  id?: string
  followName?: string
  fansName?: string
  articleId?: string
  title?: string
  authorName?: string
  collectionTime?: string
  publishTime?: string
  images?: string
}

/** 登录参数 */
export interface LoginParams {
  phone: string
  password: string
}

/** 登录返回 */
export interface LoginResult {
  code: number
  data: {
    token: string
  }
  error_message?: string
}

/** 频道配置 */
export interface TabConfig {
  tabTitles: Array<{ title: string; id: string | number }>
  tabStyles: Record<string, unknown>
}

/** 搜索结果频道配置 */
export interface SearchTabConfig {
  tabTitles: Array<{ title: string; id: string }>
  tabStyles: Record<string, unknown>
}
