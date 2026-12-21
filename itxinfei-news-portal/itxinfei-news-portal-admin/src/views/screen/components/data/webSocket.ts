/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏 WebSocket 连接管理
 */

type WsHandlers = {
  open: (ev: Event) => void
  close: (ev: CloseEvent) => void
  error: (ev: Event) => void
  message: (ev: MessageEvent) => void
}

class WebSocketApi {
  ws: WebSocket | null = null

  init(clientId: string, handlers: WsHandlers): void {
    try {
      const wsServer = import.meta.env.VITE_WS_SERVER || 'localhost:8080'
      const url = `ws://${wsServer}/ws?clientId=`
      this.ws = new WebSocket(url + clientId)
      this.ws.onopen = handlers.open
      this.ws.onclose = handlers.close
      this.ws.onerror = handlers.error
      this.ws.onmessage = handlers.message
    } catch {
      alert('抱歉，您的浏览器不支持 WebSocket!')
    }
  }
}

export default new WebSocketApi()
