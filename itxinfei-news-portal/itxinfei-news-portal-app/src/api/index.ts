/**
 * 接口层（唯一出口）。页面只 import 这里。
 *
 * 迁移自 weex 项目，全部走 @/api/http 的 uni.request 通道，
 * 签名/设备主键/token 由 http 层统一处理，页面不直接碰 uni.request。
 */
export * from './http'
export * from './types'
export { homeApi, loaddata, saveShowBehavior, unlike, getLoadUrl } from './home'
export type { LoadDir, LoadParams } from './home'
export {
  articleApi,
  loadinfo,
  loadbehavior,
  like,
  unlike as articleUnlike,
  read,
  collection,
  forward,
  share,
  follow,
} from './article'
export { commentApi, list, create, like as commentLike, reply, replyList } from './comment'
export { searchApi, load_search_history, del_search, associate_search, load_hot_keywords } from './search'
export { searchResultApi, article_search } from './searchResult'
export type { ArticleSearchParams } from './searchResult'
export { loginApi } from './login'
export { userApi, center, follows, fans, collections, profile } from './user'
