# BlackScreenHub 版本修改记录

按日期倒序记录。后续版本放在最上方，保留每次修改的页面分工、验证范围和发布状态。

## 2026-12-26｜首页关键词调整与黑屏工具扩展

**状态**　汇总 2026-12-25 至 26 日的本地修改，基于 Git 提交 `4e9c0d3`。本批修改尚未提交、推送或部署。日期用于标记本次记录，未创建 Git 版本标签。

### 一、首页最终方案

首页从纯黑壁纸下载转向一键全屏黑屏。主关键词先从 `pure black wallpaper` 改为 `black screen`，最终确定为 **`full screen black screen`**。原先承接该词的 `/black-screen` 改为显示器检查与黑屏排障指南。

| 项目 | 当前内容 |
| --- | --- |
| Title | Full Screen Black Screen – Free Online Tool |
| H1 | Full Screen Black Screen |
| Description | Open a full screen black screen in one click and go fullscreen. Free for sleep, focus, screen cleaning, and dead pixel or backlight bleed tests. Works on any monitor, TV or phone. |
| 正文变体 H2 | Full Black Screen、All Black Screen、Black Screen Blank、Full Page Black Screen |
| 首屏 | 单行 H1、黑屏预览、一个主按钮 Enter full screen。颜色、计时和下载设置默认折叠 |
| 用途与问答 | 睡眠、专注、清洁、OLED 省电、坏点与漏光测试。6 条 FAQ 覆盖 Windows 10/11、笔记本、游戏、横竖屏尺寸和退出方式等 |

**选词依据**　按用户提供的 Google Ads 规划师美国数据（截至 2026-11），该同义词组月均搜索量为 12,100，最新月为 14,800。`full screen black screen`、`full black screen`、`black screen full screen` 和 `black screen full` 共用这组数据，统计时只计一次。按用户提供的哥飞版 KD，前两个词分别为 32.3 和 44.7，因此选前者作主词。后者保留在正文和 H2，不进入首页 Title 或 H1。以上为选词参考，不能当作本站流量。

### 二、页面与关键词分工

| 页面 | 主要搜索意图 | 本次变更 |
| --- | --- | --- |
| `/` | full screen black screen | 一键全屏，保留场景说明、工具内链和 FAQ |
| `/black-screen` | black screen guide、黑屏排障 | 4 步检查、4 行判定表、LCD/OLED 对比、Windows/Mac 排障、7 条 FAQ |
| `/monitor-test` | black screen test | 黑白对照检查亮点、背光漏光和均匀性 |
| `/tools/dead-pixel-test` | dead pixel test、black screen OLED test | 补齐黑、白、红、绿、蓝五色检测 |
| `/white-screen` | white screen bright、blank white screen | 白屏照明、清洁和检测，说明亮度由设备控制 |
| `/black-screen-for-phone` | black screen for phone | iPhone、Android 全屏和竖屏图片 |
| `/video-call-black-background` | black screen for video call | 区分虚拟背景和共享黑屏 |
| `/black-background` | black background 00000 | 缩短标题，重写 H1、首段和 FAQ，增加 HEX、RGB、HSL 参考 |
| `/hex-000000` | hex 000000 | 聚焦色值，纠正五位数写法。CSS 可用 `#000` 或 `#000000` |
| `/full-screen-black-png` | black screen image、full screen black png | 新增。承接原首页壁纸下载器、自定义尺寸和壁纸 FAQ |
| `/1080p-black-screen` | 1080p black screen | 新增。提供 1920×1080 横版和 1080×1920 竖版下载 |
| `/black-screen-4k` | black screen 4k | 聚焦 UHD、5K 和 8K，链接到 1080p 专页 |

### 三、新增页面与工具

站点地图从 **40 → 43 → 53 → 55** 个网址，累计新增 15 个。保留原有 8 个色阶页和 12 个设备壁纸页。

| 批次 | 新增数 | 路径 |
| --- | ---: | --- |
| 文字、时钟和闪光 | 3 | `/black-screen-with-text`、`/black-screen-clock`、`/black-screen-flash` |
| OLED 和副屏 | 2 | `/black-screen-for-oled`、`/blank-black-screen` |
| 纯色工具 | 8 | `/red-screen`、`/green-screen`、`/blue-screen`、`/yellow-screen`、`/gray-screen`、`/pink-screen`、`/orange-screen`、`/purple-screen` |
| 图片下载 | 2 | `/full-screen-black-png`、`/1080p-black-screen` |

- **全屏面板**　点击预览进入全屏，隐藏鼠标，方向键循环切换 10 色，支持自定义 HEX。点击、轻触或按 Esc 退出。浏览器不支持原生全屏时使用页面覆盖层。
- **图片导出**　提供 16:9、9:16、1:1、4:3、3:2、21:9 六种比例，HD 至 8K 分辨率和 PNG、JPG、WebP 三种格式。比例只影响导出尺寸。
- **计时**　面板支持 10 秒及多个分钟档位，到时退出黑屏。时钟专页提供本地时间和 1–180 分钟可见倒计时。
- **文字与闪光**　支持自定义白字黑底。闪光页有光敏提示，手动触发后仅闪一次。

### 四、内链、站点地图与结构化数据

- 英文导航新增 `Black Screen Image`，指向 `/full-screen-black-png`。首页正文链接到 `/1080p-black-screen`。页脚补充颜色、OLED、空白黑屏、清洁、计时及漏光测试入口。
- `black background 00000` 由 `/black-background` 承接。首页、`/hex-000000`、`/shades/jet-black`、`/black-screen` 各保留一条精准锚文本链接。
- 首页和指南页输出 `WebApplication` 与 `FAQPage`，可见问答与结构化数据共用同一份内容。FAQ 富结果不作为上线验收指标。
- 默认站点地址改为 `https://www.blackscreenhub.online`，可由 `NEXT_PUBLIC_SITE_URL` 覆盖。当前 sitemap 对本批重点页使用 `2026-12-25`，其余沿用 `2026-11-26`。后续实质改版时按页面更新日期。

### 五、代码入口

| 修改范围 | 文件 |
| --- | --- |
| 首页文案、元数据和 FAQ | `src/app/(en)/page.tsx` |
| 黑屏指南与判定表 | `src/app/(en)/black-screen/page.tsx` |
| 全屏、换色、定时退出和导出 | `src/components/FullScreenPanel.tsx` |
| 文字、时钟、闪光与坏点检测 | `src/components/ScreenTool.tsx`、`src/lib/use-cases.ts` |
| 动态颜色页、OLED 和副屏 | `src/app/(en)/[screen]/page.tsx`、`src/lib/screen-colors.ts` |
| 下载页 | `src/app/(en)/full-screen-black-png/page.tsx`、`src/app/(en)/1080p-black-screen/page.tsx` |
| 导航、域名及站点地图 | `src/components/SiteChrome.tsx`、`src/lib/site.ts`、`src/app/sitemap.ts` |

### 六、验证与发布待办

| 项目 | 记录 |
| --- | --- |
| 本地构建产物 | 已核对首页 Title、H1、指南页和两个下载页标题。sitemap 含 55 个唯一网址，扫描这些页面的站内路径，未发现指向清单外的页面链接 |
| 精准锚文本 | 在指定的 4 个来源页找到 `black background 00000` 链接 |
| Chromium 本地检查 | 320、375、1440 像素宽度下首页标题均为一行，未出现横向溢出。默认仅显示一个工具按钮。已测试进入全屏、Esc 退出、展开设置和切换红色 |
| 上一轮导出测试 | 已核对 PNG、JPG、WebP 文件头及 7680×4320 图片尺寸。测试环境取消下载落盘，最终文件保存仍需复测 |
| 尚未确认 | 上一轮工作区断线，最终构建退出码与最新 ESLint 结果未取得。本次基于已有静态产物复核 |

- [ ] 发布前重新执行生产构建和 ESLint，复测手机端全屏及图片实际下载。
- [ ] 提交时包含新增页面、动态路由、共享组件和数据文件，避免遗漏未跟踪文件。
- [ ] 部署后核对线上 Title、H1、canonical 和 `/sitemap.xml`，检查新增页面是否可访问。
- [ ] 在 Google Search Console 按美国地区、查询和落地页比较上线前后各 28 天的展示、点击、CTR 和平均排名。重点观察首页与 `/black-screen` 是否争抢同一主词，以及 1080p、4K 和通用下载页是否分别承接目标查询。
