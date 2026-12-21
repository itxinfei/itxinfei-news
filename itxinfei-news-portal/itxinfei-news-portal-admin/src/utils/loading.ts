/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：进度条 loading 管理，替代 Vue2 的 element-ui Loading.service 单例
 */

import { ElLoading } from 'element-plus'

class LoadingManage {
  private instance: ReturnType<typeof ElLoading.service> | null = null
  private openTime = 0
  private minInterval = 500

  openLoading(): void {
    if (!this.instance) {
      this.openTime = Date.now()
      this.instance = ElLoading.service({ fullscreen: true })
    }
  }

  closeLoading(): void {
    if (this.instance) {
      const elapsed = Date.now() - this.openTime
      if (elapsed < this.minInterval) {
        // 不足最小展示时长则延迟关闭
        const self = this
        setTimeout(() => self.closeLoading(), 100)
      } else {
        this.instance.close()
        this.instance = null
        this.openTime = 0
      }
    }
  }
}

export default new LoadingManage()
