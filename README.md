# look-what-models-do

> 一句话 prompt 丢给模型，看它能做出什么。

这里收集我让不同模型做的实验：**表格里的 prompt 是当初的原话**，产物是**模型直接给出的最终文件**（纯前端、无后端）。

**▶ 在线玩：<https://look-what-models-do.github.io/>**

## 实验列表

<table>
<thead>
<tr>
<th align="center" width="44">#</th>
<th width="150">模型</th>
<th width="118">时间</th>
<th>原始 prompt</th>
<th width="152">产物</th>
</tr>
</thead>
<tbody>
<tr>
<td align="center">01</td>
<td>MiniMax&nbsp;M4</td>
<td>2026&#8209;12&#8209;09</td>
<td>整一个纯html网页，类似地平线的开放地图 3D赛车游戏，超高画质，物理真实</td>
<td><a href="https://look-what-models-do.github.io/horizon-drive/">在线试玩</a> · <a href="https://github.com/look-what-models-do/look-what-models-do.github.io/blob/main/horizon-drive/index.html">源码</a></td>
</tr>
<tr>
<td align="center">02</td>
<td>DeepSeek&nbsp;V4.1&nbsp;Flash&nbsp;1214</td>
<td>2026&#8209;12&#8209;15</td>
<td>整一个 类似 Football Manager 的真实足球模拟游戏，有2D/3D的不同视角，物理真实，球员行为像真实足球赛</td>
<td><a href="https://look-what-models-do.github.io/touchline/">在线试玩</a> · <a href="https://github.com/look-what-models-do/look-what-models-do.github.io/tree/main/touchline-source">源码</a></td>
</tr>
</tbody>
</table>

---

## 01 · HORIZON DRIVE — MiniMax M4

![HORIZON DRIVE](horizon-drive/screenshots/race.jpg)

| 项目 | 详情 |
|---|---|
| **模型** | MiniMax M4 |
| **时间** | 2026-12-09 |
| **原始 prompt** | 整一个纯html网页，类似地平线的开放地图 3D赛车游戏，超高画质，物理真实 |
| **交付形态** | 一个 `index.html`，832 KB，零外部请求（three.js 全量内联），断网也能玩 |
| **人工修改** | 无。产物就是模型输出的最终文件 |
| **世界** | 8 km × 8 km 高度场地形：雪山、湖泊、林带、村镇、15,729 棵树；7 条互通道路共 40 km（4 km 环湖赛道 / 19 km 外环公路 / 北部山道 / 4 条连接线） |
| **玩法** | 环湖赛道赛（2 圈 · 5 名 AI 对手）、外环公路长途赛（1 圈 · 19 km）、漂移挑战、自由驾驶 |
| **物理** | 0–100 km/h 3.31 s、极速 336.6 km/h、100–0 制动 35.6 m；四轮独立载荷与悬挂 |
| **画面** | 四档画质、83 万–155 万三角形、56–60 fps、昼夜循环、动态天空、TCS / ABS / AWD / 大灯 |

**操作**：`W`/`S` 油门·刹车/倒车 · `A`/`D` 转向 · `空格` 手刹 · `R` 复位到路上 · `C` 视角 · `T` 时间 · `M` 地图 · `Tab` 菜单 / 赛事

| 黄昏 | 世界地图 |
|---|---|
| ![黄昏](horizon-drive/screenshots/dusk.jpg) | ![世界地图](horizon-drive/screenshots/map.jpg) |

---

## 02 · TOUCHLINE 边线 — DeepSeek V4.1 Flash 1214

![TOUCHLINE 边线 · 3D 转播](touchline-shots/live-3d.jpg)

| 项目 | 详情 |
|---|---|
| **模型** | DeepSeek V4.1 Flash 1214 |
| **时间** | 2026-12-15 |
| **原始 prompt** | 整一个 类似 Football Manager 的真实足球模拟游戏，有2D/3D的不同视角，物理真实，球员行为像真实足球赛 |
| **人工修改** | 无。`src/`、`tests/`、`docs/`、README 均为模型输出原样；托管时只做了两处部署改动：新增 `.github/workflows/deploy.yml`，并把 `package.json` 中 `lucide-react` 的版本声明对齐到 lockfile 实际安装的 1.91.0（否则 `npm ci` 报错） |
| **交付形态** | Vite + React + TypeScript + three.js 纯前端工程，无后端；构建产物是纯静态站点（本仓 `touchline/` 即一次性生成时的构建快照），存档在 `localStorage` |
| **存档说明** | 本仓的 `touchline/` 是实验结束时（提交 `ee938cd`）构建的静态快照，作为这次一次性生成的留档；后续继续迭代的源码在 [touchline-source](https://github.com/look-what-models-do/look-what-models-do.github.io/tree/main/touchline-source)，不再同步回来 |
| **生成过程** | 单条 prompt、一个会话；会话日志里只有这一条用户消息，384 步、463 次工具调用，用时约 1 小时 45 分 |
| **经理层** | 12 家虚构俱乐部、286 名球员、13 项能力、6 套阵型、22 轮双循环；转会、训练、收件箱、董事会、赛季滚动 |
| **比赛引擎** | 90 Hz 固定步长（1/90 s）实时物理 + 22 名 AI 球员：0.43 kg 足球，重力、空气阻力、马格努斯效应、地面摩擦；越位、犯规、黄红牌、角球、点球、换人、补时 |
| **视角** | 3D 转播 / 3D 战术 / 3D 自由 + 2D 全场 / 2D 跟随，比赛中随时切换；1×/2×/4×/8× 与暂停 |
| **自测** | 34/34 单元测试；经营 92、实时比赛 53、赛季 44、视觉 27 项端到端检查全部通过（1280×720 与 1440×900 各一遍）；17 场引擎基准场均 2.47 球 |

**在线玩**：<https://look-what-models-do.github.io/touchline/>（本仓存档） · **源码 / 持续迭代**：<https://github.com/look-what-models-do/look-what-models-do.github.io/tree/main/touchline-source>

**操作**：`Space` 暂停/继续 · `1`–`4` 切换 1×/2×/4×/8× · 底部控制条切换 3D 转播 / 3D 战术 / 3D 自由 / 2D 全场 / 2D 跟随 与 战术 / 换人 · `Esc` 关闭浮层

| 2D 战术板 | 俱乐部总览 | 战术与首发 |
|---|---|---|
| ![2D 战术板](touchline-shots/live-2d.jpg) | ![俱乐部总览](touchline-shots/dashboard.jpg) | ![战术与首发](touchline-shots/tactics.jpg) |

## 说明

- prompt 是**第一次给出去的原文**，没有事后改写。
- 产物是**模型的原样输出**：我只给了那一句 prompt，代码一行没改、参数一个没调。所以这里衡量的是模型在**一句话需求**下直接能做出什么。
- 所有产物都是纯静态站点，直接由 GitHub Pages 托管；01 是单文件，克隆下来双击 `index.html` 也能玩；02 是完整前端工程，本仓只留一次性生成时的构建快照（`touchline/`），源码和后续迭代在 [touchline-source](https://github.com/look-what-models-do/look-what-models-do.github.io/tree/main/touchline-source)。
- 这个仓库只**存档**模型一次性生成的产物；需要长期迭代的项目会放到独立仓库，这里保留当时的快照和链接不变。

## 仓库结构

```
look-what-models-do/
├── horizon-drive/        # 实验 01 产物：单文件游戏 + 截图
├── touchline/            # 实验 02 产物：一次性生成的静态站点快照（index.html + assets/ + hero.jpg）
└── touchline-shots/      # 实验 02 截图（源码与迭代在 touchline-source）
```

## 加下一个实验

1. 单文件产物：新建 `<slug>/index.html`，把产物原样放进去。
2. 需要构建的工程（如实验 02）：把一次性生成的构建产物（静态站点）放进本仓存档；要继续迭代的源码放独立仓库，这里保留当时的快照和链接。
3. 在「实验列表」表格里加一行：模型、时间、prompt 原话、两个链接。
4. 提 PR 合并到 `main`，GitHub Pages 会自动发布到 `https://look-what-models-do.github.io/<slug>/`。
