<template>
  <div class="wapper">
    <div class="bg-ann">
      <svg class="triangle-canvas" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
        <polygon v-for="i in 20" :key="i" class="triangle" :class="`triangle-${i}`" points="500,200 759,650 241,650" />
      </svg>
    </div>
    <transition mode="in-out" appear enter-active-class="animated fadeInUpBig" leave-active-class="animated bounceOutRight">
      <div v-show="!showAnn" class="data-body">
        <div class="left">
          <BTitle text="活跃用户地理位置热点图" />
          <Map :width="screenWidth" :value="data.map" />
          <NTitle text="用户行为实时数据" />
          <div class="pie-body">
            <div class="pie"><NPie :width="screenWidth" color="#37cade" type="注册量" :value="data.userRegister" /></div>
            <div class="pie"><NPie :width="screenWidth" color="#f7503e" type="登录量" :value="data.userLogin" /></div>
            <div class="pie"><NPie :width="screenWidth" color="#6bb582" type="WM登录" :value="3000" /></div>
          </div>
          <div class="pie-body">
            <div class="pie"><NPie :width="screenWidth" color="#a7503e" type="关注量" :value="3000" /></div>
            <div class="pie"><NPie :width="screenWidth" color="#b53a5e" type="下载量" :value="6000" /></div>
            <div class="pie"><NPie :width="screenWidth" color="#5ba5f2" type="反馈量" :value="20020" /></div>
          </div>
          <NTitle text="用户终端设备占比" />
          <div class="pie-body">
            <div class="pie"><Pie :width="screenWidth" color="#37cade" type="IOS" :value="30" /></div>
            <div class="pie"><Pie :width="screenWidth" color="#f7503e" type="ANDROID" :value="60" /></div>
            <div class="pie"><Pie :width="screenWidth" color="#6bb582" type="OTHER" :value="20" /></div>
          </div>
          <BTitle text="较昨日用户增长比" :width="screenWidth" class="mt" />
          <Process :width="screenWidth" :value="data.userRegister" :yes-value="data.userRegisterByYes" />
        </div>
        <div class="center">
          <div class="ctitle">心飞可视化大屏</div>
          <BTitle text="全球累计注册用户数" />
          <HCore :width="screenWidth" :value="data.allUser" />
          <BTitle text="今日平台访问数据" class="mt-sm" />
          <div class="cpie-body mt-sm">
            <div class="pie"><CPie :width="screenWidth" color="#37cade" tip="活跃终端数" :value="data.registerUser" :max="data.maxRegisterUser" /></div>
            <div class="pie"><CPie :width="screenWidth" color="#f7503e" tip="活跃用户数" :value="data.activeUser" :max="data.maxActiveUser" /></div>
            <div class="pie"><CPie :width="screenWidth" color="#6bb582" tip="请求量(PV)" :value="data.visitorUser" :max="data.maxVisitorUser" /></div>
          </div>
          <BTitle text="系统实时信息台" class="mt-sm" />
          <Console :width="screenWidth" :value="data.console" />
        </div>
        <div class="right">
          <BTitle text="较昨日发布量增长" />
          <Triangles :width="screenWidth" />
          <NTitle text="文章实时用户数据" />
          <div class="pie-body">
            <div class="pie"><NPie :width="screenWidth" color="#37cade" type="阅读量" :value="2000" /></div>
            <div class="pie"><NPie :width="screenWidth" color="#f7503e" type="点赞量" :value="20020" /></div>
            <div class="pie"><NPie :width="screenWidth" color="#6bb582" type="收藏量" :value="3000" /></div>
          </div>
          <div class="pie-body">
            <div class="pie"><NPie :width="screenWidth" color="#a7503e" type="评论量" :value="3000" /></div>
            <div class="pie"><NPie :width="screenWidth" color="#b53a5e" type="分享量" :value="6000" /></div>
            <div class="pie"><NPie :width="screenWidth" color="#5ba5f2" type="转发量" :value="20020" /></div>
          </div>
          <NTitle text="文章阅读终端占比" />
          <div class="pie-body">
            <div class="pie"><Pie :width="screenWidth" color="#37cade" type="CRAWLER" :value="60" /></div>
            <div class="pie"><Pie :width="screenWidth" color="#f7503e" type="WEMIDE" :value="30" /></div>
            <div class="pie"><Pie :width="screenWidth" color="#6bb582" type="OTHER" :value="10" /></div>
          </div>
          <BTitle text="较昨日阅读增长比" :width="screenWidth" class="mt" />
          <Process :width="screenWidth" :value="792439" :yes-value="1000000" />
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：心飞可视化大屏，三栏布局 + WebSocket 实时数据
 */
import { ref, reactive, watch, onMounted, onBeforeUnmount } from 'vue'
import { ElMessage } from 'element-plus'
import BTitle from './components/btitle.vue'
import NTitle from './components/ntitle.vue'
import Map from './components/map.vue'
import Pie from './components/pie.vue'
import NPie from './components/npie.vue'
import Process from './components/process.vue'
import HCore from './components/core.vue'
import CPie from './components/cpie.vue'
import Console from './components/console.vue'
import Triangles from './components/triangles.vue'
import WSApi from './components/data/webSocket'
import { getAuthWs } from '@/api/ws'

interface ScreenData {
  console: { s: Record<string, string>; t: string }
  map: { name: string; value: [number, number] } | null
  allUser: number
  userLogin: number
  userRegister: number
  userRegisterByYes: number
  activeUser: number
  maxActiveUser: number
  registerUser: number
  maxRegisterUser: number
  visitorUser: number
  maxVisitorUser: number
}

const screenWidth = ref(document.documentElement.clientWidth)
const showAnn = ref(false)
const connect = reactive({ status: false, timer: null as ReturnType<typeof setInterval> | null })

const data = reactive<ScreenData>({
  console: { s: {}, t: '' },
  map: null,
  allUser: 32434342,
  userLogin: 328,
  userRegister: 689,
  userRegisterByYes: 700,
  activeUser: 74923000,
  maxActiveUser: 100000000,
  registerUser: 32423000,
  maxRegisterUser: 100000000,
  visitorUser: 54923000,
  maxVisitorUser: 100000000
})

const funs: Record<string, { attr: string; fun: string; path?: string; tmpl?: { s: Record<string, string>; t: string } }[]> = {
  'user-login': [
    { attr: 'userLogin', fun: 'increment' },
    { attr: 'activeUser', fun: 'increment' },
    { attr: 'map', fun: 'incrMap' },
    { attr: 'console', fun: 'printConsole', path: 'name', tmpl: { s: { color: '#fe4f3c' }, t: '\nAPP用户#登录\n' } }
  ],
  'user-register': [
    { attr: 'allUser', fun: 'increment' },
    { attr: 'userRegister', fun: 'increment' },
    { attr: 'registerUser', fun: 'increment' },
    { attr: 'console', fun: 'printConsole', path: 'name', tmpl: { s: { color: '#6efffc' }, t: '\n新用户[#]完成注册\n' } }
  ]
}

watch(
  () => data.allUser,
  (val) => {
    showAnn.value = val % 5 === 0
  }
)

function showAnnStyle(bool: boolean): Record<string, string> {
  if (!bool) {
    return { display: showAnn.value ? 'none' : 'block' }
  }
  return { display: showAnn.value ? 'block' : 'none' }
}

async function connectFun(): Promise<void> {
  if (!connect.status) {
    const result = await getAuthWs()
    if (Number(result.code) === 0) {
      const clientId = (result.data as { client_id: string }).client_id
      WSApi.init(clientId, {
        open: () => {
          connect.status = true
          ElMessage({ message: '成功连接大脑中心', type: 'success' })
        },
        close: (ev: CloseEvent) => {
          connect.status = false
          const reason = ev.reason || '服务器断开'
          ElMessage({ message: '连接被断开：' + reason, type: 'warning' })
        },
        error: () => {},
        message: (ev: MessageEvent) => {
          try {
            const parsed = JSON.parse(ev.data)
            if (parsed) {
              const processor = funs[parsed.type]
              if (processor) {
                for (const item of processor) {
                  const fn = processors[item.fun]
                  if (fn) {
                    fn(item, parsed)
                  }
                }
              }
            }
          } catch {
            // 解析失败忽略
          }
        }
      })
    } else {
      ElMessage({ message: '授权自动数据刷新错误', type: 'warning' })
    }
  }
}

function increment(parm: { attr: string }, _data: unknown): void {
  const key = parm.attr as keyof ScreenData
  const tmp = data[key] as number
  data[key] = ((tmp || 0) + 1) as never
}

function incrMap(parm: { attr: string }, d: unknown): void {
  const key = parm.attr as keyof ScreenData
  const tmp = data[key] as { name: string; value: [number, number] } | null
  const dData = (d as { data: { name: string } }).data
  const base: { name: string; value: [number, number] } = tmp || { name: dData.name, value: [0, 0] }
  const longitude = Math.random() * 90
  const latitude = Math.random() * 45
  const pos1 = Math.floor(Math.random() * 90) % 2 === 1 ? 1 : -1
  const pos2 = (Math.floor(Math.random() * 45) % 2 === 1 ? 1 : -1) * pos1
  base.value = [longitude * pos1, latitude * pos2]
  data[key] = base as never
}

function printConsole(parm: { attr: string; path?: string; tmpl?: { s: Record<string, string>; t: string } }, d: unknown): void {
  if (!parm.path || !parm.tmpl) return
  const arrs = parm.path.split('.')
  let log: unknown = (d as { data: Record<string, unknown> }).data
  for (const key of arrs) {
    log = (log as Record<string, unknown>)[key]
  }
  const text = String(log) + Math.random()
  data.console = { s: parm.tmpl.s, t: parm.tmpl.t.replace('#', text) }
}

const processors: Record<string, (parm: { attr: string; path?: string; tmpl?: { s: Record<string, string>; t: string } }, data: unknown) => void> = {
  increment,
  incrMap,
  printConsole
}

onMounted(() => {
  document.title = '欢迎进入心飞可视化大屏'
  document.body.style.backgroundColor = 'var(--screen-bg)'
  connect.timer = setInterval(connectFun, 3000)
})

onBeforeUnmount(() => {
  if (connect.timer) {
    clearInterval(connect.timer)
  }
})
</script>

<style scoped>
.wapper {
  margin: 0 var(--space-5);
  height: 99%;
}

.left {
  width: 20%;
  height: 100%;
  padding-right: var(--space-4);
  padding-top: var(--space-8);
  float: left;
}

.center {
  float: left;
  width: 60%;
  padding: 0 var(--space-4);
}

.ctitle {
  font-size: var(--font-xl);
  width: 100%;
  text-align: center;
  font-weight: bold;
  line-height: 80px;
  color: var(--screen-text);
}

.right {
  width: 20%;
  height: 100%;
  padding-left: var(--space-4);
  padding-top: var(--space-8);
  float: right;
}

.pie-body {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}

.pie {
  width: 33.33%;
}

.cpie-body {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}

.mt {
  margin-top: var(--space-4);
}

.mt-sm {
  margin-top: var(--space-3);
}

.bg-ann {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.triangle-canvas {
  width: 100%;
  height: 100%;
}

.data-body {
  position: relative;
  z-index: 1;
}
</style>
