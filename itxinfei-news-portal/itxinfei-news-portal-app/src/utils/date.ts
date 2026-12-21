/**
 * 日期格式化工具。对齐源项目 src/utils/date.js。
 * 全量 TS，时间戳统一按 number 处理。
 */

/** 左侧补零 */
function padLeftZero(str: string): string {
  return ('00' + str).substr(str.length)
}

/** 按 fmt 格式化 Date，支持 y/M/d/h/m/s 占位 */
function formatDate(date: Date, fmt: string): string {
  if (/(y+)/.test(fmt)) {
    fmt = fmt.replace(RegExp.$1, (date.getFullYear() + '').substr(4 - RegExp.$1.length))
  }
  const o: Record<string, number> = {
    'M+': date.getMonth() + 1,
    'd+': date.getDate(),
    'h+': date.getHours(),
    'm+': date.getMinutes(),
    's+': date.getSeconds(),
  }
  for (const k of Object.keys(o)) {
    if (new RegExp(`(${k})`).test(fmt)) {
      const str = o[k] + ''
      fmt = fmt.replace(RegExp.$1, RegExp.$1.length === 1 ? str : padLeftZero(str))
    }
  }
  return fmt
}

/** 秒级时间戳 → yyyy-MM-dd */
export function format10(time: number): string {
  return format13(time * 1000)
}

/** 毫秒级时间戳 → yyyy-MM-dd */
export function format13(time: number): string {
  return formatDate(new Date(time), 'yyyy-MM-dd')
}

/** 相对时间：秒级或毫秒级时间戳 → "x分钟前" 等 */
export function diffTime(time: number | string): string {
  let ts = time
  if (typeof time === 'string' && time.length === 10) {
    ts = parseInt(time, 10) * 1000
  }
  const nowDate = Date.now()
  const oldDate = new Date(Number(ts)).getTime()
  const diffTimeSec = parseInt((nowDate - oldDate) / 1000, 10)
  const oneMinute = 60
  const oneHour = 60 * oneMinute
  const oneDay = 24 * oneHour
  const oneMonth = 30 * oneDay
  const oneYear = 12 * oneMonth
  const compareArr = [oneYear, oneMonth, oneDay, oneHour, oneMinute]
  const postfix = ['年前', '个月前', '天前', '个小时前', '分钟前', '1分钟内']
  const len = 5
  for (let i = 0; i < len; i++) {
    const diff = Math.floor(diffTimeSec / compareArr[i])
    if (diff > 0) {
      return diff + postfix[i]
    } else if (i === len - 1 && diff === 0) {
      return postfix[len]
    }
  }
  return postfix[len]
}

export const dateUtil = { formatDate, padLeftZero, format10, format13, diffTime }
