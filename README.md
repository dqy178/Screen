# RuyiBigScreen｜如意数据大屏

RuyiBigScreen 是一个教学型数据可视化大屏项目，用 Vue 3、TypeScript 和 ECharts 演示一个完整前端大屏从页面布局、mock 数据、状态管理到自动化验证的基本工程结构。

## 项目预览

![如意数据大屏](docs/screenshots/dashboard-1920x1080.png)

## 项目简介

本项目面向前端初学者、数据可视化学习者和 AI 辅助编程课堂案例。它当前保持纯前端实现，默认使用 mock 数据（MSW 拦截）模拟教学数据中心的运行状态，适合用来学习数据大屏的页面拆分、图表封装、数据服务分层和工程化验证流程。

项目不是已经接入真实后端的生产系统，而是一个可继续扩展的教学样例：现在可以通过本地 mock 运行，后续可以通过环境变量平滑切换到 API 数据源。

## 核心特性

- 16:9 风格（1920×1080）的数据大屏布局，自适应窗口缩放，适合课堂演示和项目截图。
- Vue 3 + TypeScript 组织页面、组件、图表和服务层，开启 `strict` 类型检查。
- ECharts 封装访问趋势、分类占比、城市排名、能力雷达和中心态势总览。
- Pinia 管理 dashboard 数据加载和页面状态。
- mock 模式下由 MSW 提供稳定的教学演示数据，组件不直接读取 mock 文件。
- Axios API 通道已预留，通过 `VITE_DATA_SOURCE` 环境变量切换数据源。
- 统一日志系统（info / warn / error / debug），预留 Sentry 等日志平台接入点。
- Vitest 覆盖工具函数和 dashboard service 在 mock 模式下的基础行为。
- Playwright 覆盖首页可见性、指标卡片、图表容器与控制台错误检查。
- ESLint、Prettier、Stylelint 保持代码风格和质量约束。
- 自动化截图脚本生成 README 与课程资料可复用的展示图。

## 技术栈

- 构建工具：Vite 5
- 框架：Vue 3（`<script setup>` + Composition API）
- 语言：TypeScript 5（strict）
- 图表：ECharts 5
- 状态管理：Pinia 2
- 请求：Axios 1
- Mock：MSW 2（Mock Service Worker）
- 单元测试：Vitest 2
- E2E 测试：Playwright 1
- 代码质量：ESLint 8 / Prettier 3 / Stylelint 16

## 页面内容

### 头部区域
- 标题：**如意数据大屏**（渐变蓝青文本）
- 英文标识：RuyiBigScreen
- 系统时钟：每秒更新的实时时间戳与日期
- 数据源标识：显示当前数据源（mock / api）

### KPI 指标卡片（4 个）
- **今日访问量**：184,260 次（环比 +12.4%）
- **实时订单数**：5,832 单（环比 +8.7%）
- **活跃用户数**：42,651 人（环比 +5.2%）
- **系统健康度**：98.6%（环比 +0.4%）

每个卡片展示趋势箭头与环比变化，并带有主题色高亮。

### 主要图表区域（3 列布局）
1. **访问趋势**（左） - 折线图，对比访问量与订单数，近 12 小时时间点
2. **分类占比**（左） - 圆环饼图，展示业务分类分布
3. **全国态势总览**（中） - 基于经纬度散点 + 动效飞线的中心态势图，展示城市实时活跃分布
4. **城市排名**（右） - 横向柱状图，展示活跃量 TOP 城市
5. **能力雷达**（右） - 六维度雷达，评估性能、稳定、安全、体验、扩展、成本

### 底部区域（实时动态）
- **实时动态**：滚动的事件流列表，展示信息 / 警告 / 严重三级系统事件

## 数据模拟

所有数据由 MSW 在本地拦截 `/api/dashboard` 与 `/api/dashboard/summary` 返回，无需后端服务。

- mock 数据集中在 `src/mocks/dashboardMock.ts`，组件不直接引用。
- 页面组件只通过 `src/services/dashboardService.ts` 获取数据，服务层再决定是否走 MSW 或真实 Axios 请求。
- mock 数据包含：核心指标（summary）、趋势（trend）、分类占比（categories）、城市排名（ranking）、雷达（radar）、活动列表（activities）、态势地图（map）。

所有数据完全在前端生成，适合演示和课堂展示。

## 项目结构

```text
src/
├─ app/
│  ├─ App.vue                # 根组件，组合大屏布局与视图
│  └─ main.ts                # 入口：启动 MSW、挂载 Pinia 与 App
├─ assets/
│  └─ styles/global.css      # 全局样式与重置
├─ components/
│  ├─ BasePanel.vue          # 通用面板（标题 + 四角装饰）
│  ├─ BaseChart.vue          # ECharts 封装（option 驱动 + resize）
│  ├─ MetricCard.vue         # KPI 指标卡片
│  ├─ ScreenHeader.vue       # 顶部标题栏与时钟
│  └─ ActivityList.vue       # 底部实时动态列表
├─ charts/
│  ├─ LineTrendChart.vue     # 访问趋势折线图
│  ├─ BarRankingChart.vue    # 城市排名柱状图
│  ├─ PieStatusChart.vue     # 分类占比饼图
│  ├─ RadarAbilityChart.vue  # 能力雷达图
│  └─ MapOverviewChart.vue   # 中心态势总览图
├─ views/
│  └─ DashboardView.vue      # 仪表盘页面（组合以上组件）
├─ layouts/
│  └─ BigScreenLayout.vue    # 1920×1080 自适应缩放布局
├─ services/
│  ├─ http.ts                # Axios 实例 + 拦截器 + ApiResponse 解包
│  ├─ dataSource.ts          # 数据源模式（mock / api）切换
│  └─ dashboardService.ts    # 页面唯一数据访问入口
├─ mocks/
│  ├─ browser.ts             # 浏览器端 MSW worker
│  ├─ server.ts              # 测试用 MSW node server
│  ├─ handlers.ts            # 请求处理器（/api/dashboard...）
│  └─ dashboardMock.ts       # mock 数据生成
├─ stores/
│  └─ dashboardStore.ts      # Pinia 状态管理
├─ utils/
│  ├─ format.ts              # 数值 / 时间格式化
│  └─ resize.ts              # 响应式 resize 观察器
├─ logs/
│  └─ logger.ts              # 统一日志系统
├─ types/
│  └─ dashboard.ts           # 数据类型定义
└─ tests/
   ├─ unit/                  # Vitest 单元测试
   └─ e2e/                   # Playwright E2E 测试

public/
└─ mockServiceWorker.js      # MSW 生成的 worker 脚本
```

## 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

Vite 默认自动打开浏览器，访问地址：

```text
http://localhost:5173/
```

> 如需手动打开，浏览器访问上述地址即可。开发服务器会先启动 MSW worker，再挂载应用。

## 常用命令

```bash
# 启动开发服务器（自动打开浏览器）
npm run dev

# 生产构建（含 vue-tsc 类型检查）
npm run build

# 预览构建产物
npm run preview

# 代码检查
npm run lint

# 代码格式化
npm run format

# 单元测试
npm run test

# E2E 测试（Playwright 自动启动并打开浏览器）
npm run test:e2e
```

## 数据源说明

当前项目默认采用 mock 数据源（`VITE_DATA_SOURCE=mock`），由 MSW 在浏览器端拦截接口请求返回本地数据，无需接入后端 API。

切换数据源只需修改 `.env`：

```dotenv
# mock 模式（默认，教学演示）
VITE_DATA_SOURCE=mock

# api 模式（预留真实后端）
VITE_DATA_SOURCE=api
VITE_API_BASE_URL=/api
```

切换为 `api` 后，`dashboardService` 会直接走 Axios 请求真实接口；响应结构遵循 `ApiResponse<T>`（`{ code, message, data, timestamp }`），`http.ts` 已统一解包。后端只需按该结构返回即可平滑接入。

如果当前还没有真实后端，可将 MSW handler 中的返回替换为你期望的接口对接逻辑，或自行实现 `/api/dashboard`。

当前仓库不附带真实后端服务。

## 自定义修改

项目遵循模块化分层，修改点清晰：

### 修改颜色主题
编辑各组件 `<style scoped>` 中的颜色，或抽取到 `src/assets/styles/global.css` 的 CSS 变量：
- 主青色：`#36e2ff`
- 主蓝色：`#5b8cff`
- 紫色：`#7d5bff`
- 绿色：`#3ef0a8`
- 背景：`#050b1a`

### 修改 mock 数据
编辑 `src/mocks/dashboardMock.ts` 中的初始值与生成逻辑，例如指标基准、趋势点数、城市列表等。

### 修改刷新 / 轮询策略
在 `src/stores/dashboardStore.ts` 的 `fetchAll` 上包一层 `setInterval`（或配合 WebSocket），即可实现定时刷新。

### 增加新图表
在 `src/charts/` 新建一个 `.vue` 组件，复用 `BaseChart`，只负责把数据计算成 ECharts `option`；再在 `DashboardView.vue` 中用 `BasePanel` 包裹挂接即可。

### 接入日志平台
在 `src/logs/logger.ts` 中给 `Logger` 传入 `reporter` 回调，即可接入 Sentry 或其它日志平台（错误级别已预留上报位置）。

## 测试与质量保障

项目包含以下验证手段：

- TypeScript 严格模式构建检查（`vue-tsc`）。
- ESLint 检查 TypeScript 与 Vue 代码。
- Stylelint 检查样式。
- Vitest 单元测试（工具函数、dashboard service mock 模式）。
- Playwright E2E 测试（首页可见性、指标卡片、图表容器、控制台错误）。
- Vite 生产构建验证。

推荐在提交前运行：

```bash
npm run lint
npm run test
npm run build
npm run test:e2e
```

### 自动化截图

```bash
node scripts/screenshot.cjs
```

默认访问地址：

```text
http://localhost:5173/
```

默认输出文件：

```text
docs/screenshots/dashboard-1920x1080.png
```

截图视口为 `1920x1080`。脚本会等待标题、指标卡片和中心态势总览渲染完成；如果浏览器 console 出现 error，截图会保留，但命令会失败并打印错误列表。

## 适合学习什么

- Vue 3 项目结构和组件拆分。
- 数据大屏 16:9 布局与自适应缩放约束。
- ECharts 图表封装、`option` 驱动和 `resize` 处理。
- mock 数据、service 层和 API 切换设计。
- Pinia 状态管理与页面数据加载。
- TypeScript 类型建模。
- 统一日志系统的设计。
- Vitest 单元测试和 Playwright E2E 测试。
- 自动化截图在 README、课程资料和视觉验收中的用法。
- ESLint、Prettier、Stylelint 等前端工程规范。

## 后续计划

- 接入真实 API 示例（含轮询 / WebSocket 实时刷新）。
- 增加更多教学场景图表组件。
- 增加主题切换能力。
- 增加视觉回归测试示例。
- 补充部署到静态站点平台的示例流程。

## License

本项目使用 MIT License。
