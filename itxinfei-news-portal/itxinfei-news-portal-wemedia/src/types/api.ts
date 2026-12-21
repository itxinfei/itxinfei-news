/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：后端接口响应类型定义（先定义 interface 再消费，禁止 any）
 */
/** 后端统一响应外壳（不同接口字段名有 errorMessage / error_message 两种历史口径，均兼容） */
export interface ApiResult<T = unknown> {
  code?: number
  msg?: string
  message?: string
  errorMessage?: string
  error_message?: string
  data?: T
  /** 部分接口在外壳层返回图片 host */
  host?: string
  /** 列表类接口在外壳层返回总数 */
  total?: number
  [key: string]: unknown
}

/** 登录用户（后端 data.user 子集） */
export interface LoginUser {
  name?: string
  photo?: string | null
  id?: string | number
}

/** 登录结果（后端 data：token + user） */
export interface LoginResultData {
  token: string
  user: LoginUser
}

/** 文章频道 */
export interface ChannelItem {
  id: string | number
  name: string
}

/** 内容列表中的文章项（后端字符串型状态/上下架标记） */
export interface ArticleItem {
  id: string | number
  title: string
  /** 状态：0 草稿 / 1 待审核 / 2 未通过 / 3 待人工 / 4 待发布 / 8 待发布 / 9 已发表 / 100 已删除 */
  status: string
  /** 上架 1 / 下架 0（status=9 时有效） */
  enable?: string
  /** 审核失败原因 */
  reason?: string
  /** 封面图，逗号分隔 */
  images?: string
  publish_time?: string | number
}

/** 文章列表接口返回（业务字段在外壳层：data 为数组 + total + host） */
export interface ArticleListResponse {
  data: ArticleItem[]
  total: number
  host?: string
}

/** 文章详情（编辑回显用） */
export interface ArticleDetail {
  id: string | number
  title: string
  channel_id: string | number | null
  labels: string
  /** 0 无图 / 1 单图 / 3 三图 / -1 自动 */
  type: string
  publish_time: string | number | null
  /** 内容 JSON 字符串 */
  content?: string
  /** 封面图，逗号分隔 */
  images?: string
}

/** 图片素材 */
export interface ImageItem {
  id: string | number
  url: string
  /** 收藏标记（素材管理接口为 is_collection，发布弹层接口为 is_collected） */
  is_collection?: number
  is_collected?: number
}

/** 素材分页结果（业务字段在外壳层：data.list + data.total） */
export interface ImageListResult {
  list: ImageItem[]
  total: number
}

/** 评论 / 回复项 */
export interface CommentItem {
  com_id: string | number
  aut_name: string
  aut_photo?: string | null
  pubdate: string
  content: string
  like_count: number
  reply_count: number
  is_top: boolean
  is_liking: boolean
  /** 回复列表与分页游标（组件内部扩展字段） */
  replyList?: CommentItem[]
  showReply?: boolean
  last_id?: string | number
  end_id?: string | number
}

/** 评论列表接口返回（外壳直接携带业务字段） */
export interface CommentListResult {
  art_title: string
  art_pubdate: string
  last_id: string | number
  end_id: string | number
  results: CommentItem[]
}

/** 粉丝项 */
export interface FansItem {
  id?: string | number
  fans_id: string | number
  fans_name: string
  is_follow: number
  /** 组件内部扩展：头像 */
  photo?: string
}

/** 粉丝列表接口返回（业务字段在外壳层：data 为数组 + total） */
export interface FansListResponse {
  data: FansItem[]
  total: number
}

/** 统计明细行（图文/粉丝统计共用字段口径） */
export interface StatisticsItem {
  created_time: string | number
  article: number
  read_count: number
  likes: number
  comment: number
  collection: number
  follow: number
  unlikes: number
}

/** 画像统计项（name 形如 "sex:male" / "age:18" / "read:xxx"） */
export interface PortraitItem {
  name: string
  value: string | number
}

/** 用户个人资料（后端 user/profile 出参） */
export interface UserProfile {
  id?: string | number
  name?: string
  photo?: string | null
  mobile?: string
  email?: string
  intro?: string
}
