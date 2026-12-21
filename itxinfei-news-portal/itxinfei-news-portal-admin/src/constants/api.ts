/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：API 路径常量，集中管理所有后端接口地址
 */

export const API_GETPHONECODE = 'sms/codes/' // 获取短信验证码
export const API_USERAUTH = '/login/in' // 用户认证
export const API_CAPTCHAS = 'captchas/' // 人机验证码
export const API_USERIMAGES_LIST = '/api/v1/media/material/list' // 用户图片素材列表
export const API_USERIMAGES_ADD = '/api/v1/media/material/upload_picture' // 上传图片素材
export const API_CHANNELS = '/api/v1/channel/channels' // 获取文章频道
export const API_ARTICLES = '/api/v1/media/news/submit' // 发表文章(新建) / 编辑
export const API_SEARCHARTICELS = '/api/v1/media/news/list' // 检索文章
export const API_ARTICLES_DELETE = '/api/v1/media/news/del_news' // 删除文章
export const API_ARTICLES_INFO = '/api/v1/media/news/news' // 获取文章详情
export const API_COMMENTS = 'comments' // 获取评论或评论回复
export const API_COMMENT_LIST = '/api/v1/comment/list' // 评论列表

export const API_CLOSECOMMENTS = 'comments/status' // 关闭或打开评论
export const API_ADMIRECOMMENT = 'comment/likings' // 对评论或回复点赞
export const API_CANCELADMIRECOMMENT = 'comment/likings/' // 对评论或回复取消点赞
export const API_MODIFYIMAGE_COL = '/api/v1/media/material/collect' // 收藏素材
export const API_MODIFYIMAGE_COL_CANCEL = '/api/v1/media/material/cancel_collect' // 取消收藏
export const API_MODIFYIMAGE_DELETE = '/api/v1/media/material/del_picture' // 删除图片
export const API_USERPROFILE = 'user/profile' // 获取用户个人资料
export const API_FANS = '/api/v1/user_fans/list' // 粉丝列表
export const API_FOLLOWER_PORTRAIT = '/api/v1/user_fans/fans_portrait' // 粉丝性别数据
export const API_HEAD = 'user/photo' // 编辑用户头像
export const API_FANS_AVATAR = '/api/v1/user_fans/avatar' // 获取粉丝头像
export const API_CHANGE_FOLLOW_STATE = '/api/v1/user_fans/change_follow_state' // 改变关注状态
export const API_GET_FANS_STATISTIC = '/api/v1/statistics/fans' // 粉丝统计数据

export const API_STATISTICS_NEWS = '/api/v1/statistics/news' // 图文统计
export const API_STATISTICS_FANS = '/api/v1/statistics/fans' // 粉丝统计
export const API_STATISTICS_PORTRAIT = '/api/v1/statistics/portrait' // 画像统计

export const API_WEBSOCKET_AUTH = '/api/v1/websocket/admin' // ws 授权验证
export const API_AUTH_LIST = '/api/v1/admin/auth/list' // 审核列表
export const API_AUTH_PASS = '/api/v1/admin/auth/authPass' // 通过审核
export const API_AUTH_FAIL = '/api/v1/admin/auth/authFail' // 驳回审核

export const API_COMMON_LIST = '/api/v1/admin/common/list' // 通用列表加载器
export const API_COMMON_UPDATE = '/api/v1/admin/common/update' // 通用修改
export const API_COMMON_DELETE = '/api/v1/admin/common/delete' // 通用删除
