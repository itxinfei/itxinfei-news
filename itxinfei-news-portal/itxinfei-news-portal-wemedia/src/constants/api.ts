/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：后端接口路径常量（与原 Vue2 工程 constants/api.js 逐条一致，保留原契约）
 */
// 获取短信验证码
export const API_GETPHONECODE = 'sms/codes/'
// 用户认证
export const API_USERAUTH = '/login/in'
// 人机验证码
export const API_CAPTCHAS = 'captchas/'
// 用户图片素材列表
export const API_USERIMAGES_LIST = '/api/v1/media/material/list'
// 用户图片素材上传
export const API_USERIMAGES_ADD = '/api/v1/media/material/upload_picture'
// 获取文章频道
export const API_CHANNELS = '/api/v1/channel/channels'
// 发表文章（post 提交 / 编辑）
export const API_ARTICLES = '/api/v1/media/news/submit'
// 检索文章
export const API_SEARCHARTICELS = '/api/v1/media/news/list'
// 上下架
export const API_ARTICLES_UPDOWN = '/api/v1/media/news/down_or_up'
// 删除文章
export const API_ARTICLES_DELETE = '/api/v1/media/news/del_news'
// 获取文章详情
export const API_ARTICLES_INFO = '/api/v1/media/news/news'
// 评论相关
export const API_COMMENTS = 'comments'
export const API_COMMENT_LIST = '/api/v1/comment/list'
export const API_CLOSECOMMENTS = 'comments/status'
export const API_ADMIRECOMMENT = 'comment/likings'
export const API_CANCELADMIRECOMMENT = 'comment/likings/'
// 素材收藏 / 删除
export const API_MODIFYIMAGE_COL = '/api/v1/media/material/collect'
export const API_MODIFYIMAGE_COL_CANCEL = '/api/v1/media/material/cancel_collect'
export const API_MODIFYIMAGE_DELETE = '/api/v1/media/material/del_picture'
// 用户资料与头像
export const API_USERPROFILE = 'user/profile'
export const API_HEAD = 'user/photo'
// 粉丝相关
export const API_FANS = '/api/v1/user_fans/list'
export const API_FOLLOWER_PORTRAIT = '/api/v1/user_fans/fans_portrait'
export const API_FANS_AVATAR = '/api/v1/user_fans/avatar'
export const API_CHANGE_FOLLOW_STATE = '/api/v1/user_fans/change_follow_state'
export const API_GET_FANS_STATISTIC = '/api/v1/statistics/fans'
// 统计相关
export const API_STATISTICS_NEWS = '/api/v1/statistics/news'
export const API_STATISTICS_FANS = '/api/v1/statistics/fans'
export const API_STATISTICS_PORTRAIT = '/api/v1/statistics/portrait'
