/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：HTTP 状态码对应提示文案
 */

const Status: Record<number, string> = {
  404: '手机号不正确',
  400: '请求参数错误',
  401: 'token过期或未传',
  403: '操作失败',
  507: '服务器数据库异常'
}

export default Status
