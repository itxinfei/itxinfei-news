/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：日期格式化工具，移植自 Vue2 版 utils/date.js
 */

class FormatDate {
  /** 格式化日期，支持 yyyy/M/d/h/m/s 占位 */
  formatDate(date: Date, fmt: string): string {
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
  }

  padLeftZero(str: string): string {
    return ('00' + str).substr(str.length)
  }

  /** 秒级时间戳格式化为 yyyy-MM-dd */
  format10(time: number): string {
    return this.format13(time * 1000)
  }

  /** 毫秒时间戳格式化为 yyyy-MM-dd */
  format13(time: number | undefined): string {
    if (time === undefined) {
      return ''
    }
    const date = new Date(time)
    return this.formatDate(date, 'yyyy-MM-dd')
  }

  /** 毫秒时间戳格式化为 yyyy-MM-dd hh:mm:ss */
  format13HH(time: number | undefined): string {
    if (time === undefined) {
      return ''
    }
    const date = new Date(time)
    return this.formatDate(date, 'yyyy-MM-dd hh:mm:ss')
  }

  /** 最近 N 天的时间戳（当前 + N 天） */
  getNearTime(addDayCount: number): number {
    const dd = new Date()
    return dd.getTime() + addDayCount * 24 * 3600000
  }

  /** 本周开始时间戳 */
  getWeekSTime(): number {
    const dd = new Date()
    dd.setDate(dd.getDate() - dd.getDay())
    return dd.getTime()
  }

  /** 本周结束时间戳 */
  getWeekETime(): number {
    const dd = new Date()
    dd.setDate(dd.getDate() + (7 - dd.getDay()))
    return dd.getTime()
  }

  /** 计算距今多久的相对时间文案 */
  diffTime(time: string | number): string {
    let timeStr = time
    if (typeof time === 'string' && time.length === 10) {
      timeStr = parseInt(time) * 1000
    }
    const nowDate = new Date().getTime()
    const oldDate = new Date(timeStr as number).getTime()
    const diffTime = parseInt(((nowDate - oldDate) / 1000).toString(), 10)
    const oneMinute = 60
    const oneHour = 60 * oneMinute
    const oneDay = 24 * oneHour
    const oneMonth = 30 * oneDay
    const oneYear = 12 * oneMonth
    const compareArr = [oneYear, oneMonth, oneDay, oneHour, oneMinute]
    const postfix = ['年前', '个月前', '天前', '个小时前', '分钟前', '1分钟内']
    const len = 5
    for (let i = 0; i < len; i++) {
      const diff = Math.floor(diffTime / compareArr[i])
      if (diff > 0) {
        return diff + postfix[i]
      } else if (i === len - 1 && diff === 0) {
        return postfix[len]
      }
    }
    return ''
  }
}

export default new FormatDate()
