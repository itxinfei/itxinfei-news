/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：日期工具（沿用原 Vue2 工程 utils/date.js 口径，单例调用）
 */
interface FormatDate {
  /** 按 fmt 格式化日期 */
  formatDate(date: Date, fmt: string): string
  /** 补零 */
  padLeftZero(str: string): string
  /** 秒级时间戳 → yyyy-MM-dd */
  format10(time: number): string
  /** 毫秒级时间戳 → yyyy-MM-dd */
  format13(time: number): string
  /** 毫秒级时间戳 → yyyy-MM-dd hh:mm:ss */
  format13HH(time: number): string
  /** 最近几天时间（返回毫秒时间戳） */
  getNearTime(addDayCount: number): number
  /** 本周开始时间（返回毫秒时间戳） */
  getWeekSTime(): number
  /** 本周结束时间（返回毫秒时间戳） */
  getWeekETime(): number
  /** 相对时间文案（如「3天前」） */
  diffTime(time: string | number): string
}

const formatDateImpl: FormatDate = {
  formatDate(date, fmt) {
    if (/(y+)/.test(fmt)) {
      fmt = fmt.replace(RegExp.$1, (date.getFullYear() + '').substr(4 - RegExp.$1.length))
    }
    const o: Record<string, number> = {
      'M+': date.getMonth() + 1,
      'd+': date.getDate(),
      'h+': date.getHours(),
      'm+': date.getMinutes(),
      's+': date.getSeconds()
    }
    for (const k in o) {
      if (new RegExp(`(${k})`).test(fmt)) {
        const str = o[k] + ''
        fmt = fmt.replace(RegExp.$1, RegExp.$1.length === 1 ? str : this.padLeftZero(str))
      }
    }
    return fmt
  },
  padLeftZero(str) {
    return ('00' + str).substr(str.length)
  },
  format10(time) {
    return this.format13(time * 1000)
  },
  format13(time) {
    if (time === undefined) {
      return ''
    }
    const date = new Date(time)
    return this.formatDate(date, 'yyyy-MM-dd')
  },
  format13HH(time) {
    if (time === undefined) {
      return ''
    }
    const date = new Date(time)
    return this.formatDate(date, 'yyyy-MM-dd hh:mm:ss')
  },
  getNearTime(addDayCount) {
    const dd = new Date()
    return dd.getTime() - addDayCount * 24 * 3600000
  },
  getWeekSTime() {
    const dd = new Date()
    dd.setDate(dd.getDate() - dd.getDay())
    return dd.getTime()
  },
  getWeekETime() {
    const dd = new Date()
    dd.setDate(dd.getDate() + (7 - dd.getDay()))
    return dd.getTime()
  },
  diffTime(time) {
    let timeValue = time
    if (typeof time === 'string' && time.length === 10) {
      timeValue = parseInt(time, 10) * 1000
    }
    const nowDate = new Date().getTime()
    const oldDate = new Date(timeValue as number).getTime()
    const diffTime = Math.floor((nowDate - oldDate) / 1000)
    const oneMinute = 60
    const oneHour = 60 * oneMinute
    const oneDay = 24 * oneHour
    const oneMonth = 30 * oneDay
    const oneYear = 12 * oneMonth
    const compareArr = [oneYear, oneMonth, oneDay, oneHour, oneMinute]
    const postfix = ['年前', '个月前', '天前', '个小时前', '分钟前', '1分钟内']
    for (let i = 0; i < compareArr.length; i++) {
      const diff = Math.floor(diffTime / compareArr[i])
      if (diff > 0) {
        return diff + postfix[i]
      }
      if (i === compareArr.length - 1 && diff === 0) {
        return postfix[postfix.length - 1]
      }
    }
    return ''
  }
}

export default formatDateImpl
