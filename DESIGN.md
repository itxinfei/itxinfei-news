# 心飞头条（itxinfei-news）设计语言基线

> 真源：本文件是 itxinfei-news 全部前端的唯一设计口径。各端令牌只能映射到本文件，禁止自造色值与尺度。
>
> 修订顺序：先改本文件 → 再改各端令牌文件 → 再改页面。

## 1. 适用范围

| 端 | 技术栈（实测） | 令牌文件 | 状态 |
|---|---|---|---|
| `itxinfei-news-web/itxinfei-news-admin` | Vue ^3.5.46 / Element Plus ^2.14.9 / Pinia ^4.1.0 / Vite ^8.4.1 / TS ^6.0.3 | `src/theme.css` | 在用 |
| `itxinfei-news-web/itxinfei-news-wemedia` | Vue ^3.5.46 / Element Plus ^2.14.9 / Pinia ^4.1.0 / Vite ^8.4.1 / TS ^6.0.3 | `src/tokens.css` | 在用 |
| `itxinfei-news-web/itxinfei-news-app` | uni-app / Vue ^3.4.21 / Pinia ^2.2.6 / Vite ^5.4.8 / TS ^5.5.4 | `src/tokens.css` | 在用 |
| `itxinfei-news-portal/**`（三套） | Vue ^2.6.5 / Element UI ^2.4.11 | `src/styles/variables.scss` | **冻结**，只修 bug 不加新页面 |

## 2. 品牌色：存在冲突，待拍板

两个来源给出不同主色，均为代码实测，**本文件不替你做选择**：

| 来源 | 值 | 依据 |
|---|---|---|
| `itxinfei-news-web/itxinfei-news-admin/src/theme.css`、`itxinfei-news-wemedia` 侧 | `#ED4040` | 注释写「今日头条设计令牌主题」，`--el-color-primary` 与 `--brand` 同为该值 |
| `itxinfei-news-web/itxinfei-news-app/src/tokens.css` | `#F74346` | 注释写「主色；旧 `#ED4040` / `#ff6b35` 全部废弃」 |

裁决建议：以 `itxinfei-news-app` 的 `#F74346` 为全端唯一主色（它是明确声明废弃旧值的一侧），把 admin 与 wemedia 的 `#ED4040` 收敛过去。**这条待你拍板后执行**，执行前新页面按 `#ED4040` 写会与 C 端不一致，须注意。

收敛后令牌口径：

| 令牌 | 值 | 用途 |
|---|---|---|
| `--brand` | `#F74346` | 主按钮、选中态、主链接 |
| `--brand-strong` | `#D62F32` | 正文级品牌文字（白字 4.6:1，达 AA，派生值） |
| `--brand-dark` | `#D93A3D` | 按压 |
| `--brand-subtle` | `#FFF1F0` | 主色浅底 |

## 3. 中性与语义色（`itxinfei-news-app/tokens.css` 实测值）

| 令牌 | 值 | 用途 |
|---|---|---|
| `--text-title` | `#1A1A1A` | 标题 |
| `--text-body` | `#4E5969` | 正文 |
| `--text-secondary` | `#86909C` | 辅助 |
| `--text-placeholder` | `#A9AEB8` | 占位符 |
| `--surface-page` | `#F7F7F7` | 页面底 |
| `--surface-card` | `#FFFFFF` | 卡片 |
| `--surface-muted` | `#F2F3F5` | 输入框 / 占位底 |
| `--line` | `#E5E6EB` | 描边 |
| `--line-strong` | `#C9CDD4` | 强描边 |
| `--success` / `--success-bg` | `#07C160` / `#E8F7EE` | 已完成 |
| `--warning` / `--warning-bg` | `#FF9500` / `#FFF4E5` | 待处理 |
| `--danger` / `--danger-bg` | `#DE3026` / `#FDECEA` | 异常 |

字体上的白字层级单独登记：`--white-30 / --white-70 / --white-85`，只允许出现在品牌色头部。

## 4. 尺度

- 间距（移动 rpx）：`4 / 8 / 12 / 16 / 20 / 24 / 32 / 40`；桌面端 px 同档位。
- 圆角（移动 rpx）：`8 / 12 / 16 / 999`；桌面端 px 取 `4 / 6 / 12 / 999`（标签 4、输入与按钮 6、卡片 12）。
- 字号（移动 rpx）：`22 / 28 / 32 / 36`；桌面端 px：`12 / 14 / 16 / 20 / 24`。正文不小于 12px / 28rpx。
- 字族：`"PingFang SC","Microsoft YaHei",system-ui,-apple-system,sans-serif`。
- 阴影：卡片一层，浮层一层，不叠加。

## 5. 组件库接线

- Element Plus 端：只改 `--el-*` 变量（`--el-color-primary` 及其 `light-3/5/7/8/9`、`dark-2` 六档必须成套），不覆盖 `.el-*` 内部类。
- uni-app 端：`uni.scss` 只放 uni 内置组件变量，业务色走 `var(--brand)` 等自定义属性，禁止在 `uni.scss` 写 hex。
- 禁止新增 `:deep()` 穿透、禁止 `!important`。

## 6. 禁止清单

渐变文字、紫蓝渐变按钮、毛玻璃滥用、emoji 当图标、假状态徽章与闪烁小圆点、卡片套卡片超两层、左侧彩色竖条强调、所有元素同一圆角、编造数据冒充真实、模板内联 `style="..."`、`:deep()` 穿透、`!important`、页面裸 hex、标尺外散值。

## 7. 验收门禁

- 样式守卫：本次新增裸色、裸 px/rpx、`!important` 为 0。
- 布局门禁：桌面 1280 / 1366 / 1440 / 1920 无右侧裁切、无表格溢出；移动 375 / 390 单列不挤。
- 五态齐全：空态、加载态、错误态、超长文本、超多数据。
- 主色一致性：admin、wemedia、app 三端主按钮取色必须同值，收敛完成前不接新页面。

## 8. 待办

1. 拍板主色（`#F74346` vs `#ED4040`）。
2. 拍板后把 admin / wemedia 的 `--el-color-primary` 六档与 `--brand` 成套改齐。
3. `itxinfei-news-portal` 三套 Vue 2 工程保持冻结，不参与令牌收敛。