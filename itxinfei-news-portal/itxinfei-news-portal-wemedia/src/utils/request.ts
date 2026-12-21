/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：Axios 请求封装（沿用原 Vue2 工程拦截器口径：token 头、json-bigint、refresh_token、错误码跳转）
 */
import axios from 'axios'
import type { AxiosRequestConfig } from 'axios'
import BigInt from 'json-bigint'
import { ElMessage } from 'element-plus'
import router from '@/router'
import { getUser, setUser } from '@/utils/store'
import { API_USERIMAGES_ADD, API_HEAD } from '@/constants/api'

// create an axios instance
const service = axios.create({
  baseURL: '/wemedia/MEDIA', // api 的 base_url
  timeout: 10000, // request timeout
  transformResponse(data: unknown) {
    if (data) {
      // 后端数据库对 id 做了大整型处理，必须用 json-bigint 解析保证数据正确
      return BigInt.parse(data as string)
    }
    return data
  }
})

/** 是否为图片上传类请求（这类请求不设默认 json Content-Type） */
function isImgUpload(config: AxiosRequestConfig): boolean {
  return (
    config.url === API_USERIMAGES_ADD && config.method === 'post'
  ) || (config.url === API_HEAD && config.method === 'patch')
}

// request 拦截器
service.interceptors.request.use(
  (config) => {
    const user = getUser()
    if (user && user.token) {
      // 如果当前缓存中存在用户令牌，走后台接口的参数格式
      if (!isImgUpload(config)) {
        // 在非图片上传场景下，给默认的上传格式
        config.headers['Content-Type'] = 'application/json'
      } else {
        config.headers['Content-Type'] = 'multipart/form-data'
      }
      config.headers['token'] = user.token
    }
    return config
  },
  (error) => {
    Promise.reject(error)
  }
)

// response 拦截器
service.interceptors.response.use(
  (response) => {
    // 响应头刷新 token：更新本地缓存中的用户令牌
    if (response.headers && response.headers.refresh_token) {
      const user = getUser()
      if (user) {
        user.token = response.headers.refresh_token as string
        setUser(user)
      }
    }
    // 直接返回返回体中的结构
    const body = response.data
    if (body && (body as { code?: number }).code) {
      const code = (body as { code: number }).code
      if (code > 49 && code < 70) {
        router.replace({ path: '/login' })
      }
    }
    return response.data
  },
  (error) => {
    const messageMap: Record<number, string> = {
      400: '请求参数错误',
      401: 'token过期或未传',
      403: '操作失败',
      404: '找不到请求的url',
      500: '服务器异常',
      507: '服务器数据库异常'
    }
    const status = error.response ? error.response.status : ''
    const message = status !== '' && status in messageMap ? messageMap[status] : '处理异常'
    ElMessage({
      message,
      type: 'warning',
      duration: 5 * 1000,
      onClose: status === 401 ? () => router.replace({ path: '/login' }) : undefined
    })
    // 终止当前的 promise 链
    return new Promise(() => {})
  }
)

/**
 * 统一请求入口：拦截器已把响应体剥壳，这里把 AxiosResponse 收敛为业务外壳 T。
 * axios 自带类型里的 any 不进入本工程代码，用 unknown 收窄后强转。
 */
async function request<T>(config: AxiosRequestConfig): Promise<T> {
  return service(config) as unknown as Promise<T>
}

export default request
