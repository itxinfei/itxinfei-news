/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：全局 Loading 管理（沿用原 Vue2 工程 utils/loading.js 口径：单实例、最小展示间隔 500ms）
 */
import { ElLoading } from 'element-plus'
import type { LoadingInstance } from 'element-plus'

class LoadingManage {
  private myLoading: LoadingInstance | null = null
  private loadingTimer = 0
  private timeInterval = 500 // 一个弹层的最小时间间隔

  /** 打开一个进度条；当前已有进度条在展示则不再打开，只保持一个实例 */
  openLoading(): void {
    if (!this.myLoading) {
      this.loadingTimer = new Date().getTime()
      this.myLoading = ElLoading.service()
    }
  }

  /** 关闭进度条；不足最小间隔则延迟关闭，避免闪烁 */
  closeLoading(): void {
    if (this.myLoading) {
      const currentTime = new Date().getTime()
      if (currentTime - this.loadingTimer < this.timeInterval) {
        setTimeout(() => {
          this.closeLoading()
        }, 100)
      } else {
        this.myLoading.close()
        this.myLoading = null
        this.loadingTimer = 0
      }
    }
  }
}

export default new LoadingManage()
