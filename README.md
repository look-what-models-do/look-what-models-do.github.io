# look-what-models-do

> 一句话 prompt 丢给模型，看它能做出什么。

这里收集我让不同模型做的实验：**表格里的 prompt 是当初的原话**，产物是**能直接打开就跑的静态文件**，不依赖构建、不依赖后端。

**▶ 在线玩：<https://look-what-models-do.github.io/>**

## 实验列表

<table>
<thead>
<tr>
<th align="center" width="44">#</th>
<th width="130">模型</th>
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

## 说明

- prompt 是**第一次给出去的原文**，没有事后改写。
- 产物是**模型的原样输出**：我只给了那一句 prompt，之后没改过代码、没调参数、没让它返工；分模块、自测、跑回归、修 bug 都是它自己做的。所以这里衡量的是模型在**一句话需求**下能自主走到多远。
- 所有产物都是静态单文件，直接由 GitHub Pages 托管；克隆下来双击 `index.html` 也能玩。

## 仓库结构

```
look-what-models-do/
└── horizon-drive/
    ├── index.html        # 实验 01 的产物（单文件游戏，直接打开）
    └── screenshots/      # 截图
```

## 加下一个实验

1. 新建 `<slug>/index.html`，把产物原样放进去（单文件优先，不要构建步骤）。
2. 在「实验列表」表格里加一行：模型、时间、prompt 原话、两个链接。
3. push 到 `main`，GitHub Pages 会自动发布到 `https://look-what-models-do.github.io/<slug>/`。
