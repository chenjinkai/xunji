---
name: destination-spot-list
description: 按目的地（中文名、id 或 pinyin，如南京/nanjing、西安/xian）查询寻迹（xunji）网站收录的主要景点列表，输出景点名称、级别、年代、别名、亮点、小景点与文物清单，并标注热门景点。当用户询问某目的地有哪些景点、景点索引、景点列表、收录了哪些古迹，或需要快速了解某城市的景点构成时使用本技能。
---

# 目的地景点列表（Destination Spot List）

## 概述

快速查询指定目的地收录的主要景点，输出结构化列表。查询由脚本直接读取数据文件完成，无需人工翻阅大型 JS 文件。

## 使用场景

- 用户询问「南京有哪些景点」「西安收录了什么」「列出所有目的地」
- 需要了解某目的地的景点构成、别名、级别、亮点
- 需要确认某个景点是否已收录、其 id 是什么
- 在生成景点介绍前，先查看目的地现有景点列表（可与 `spot-intro-generator` 配合使用）

## 工作流程

### 步骤 1：确认目的地

- 从用户请求中提取目的地名称，支持中文名、id 或 pinyin（如 `南京`、`nanjing`）。
- 用户未指定目的地时，先运行脚本列出所有目的地，再询问用户选择。

### 步骤 2：运行查询脚本

脚本位于本技能目录下，`ROOT` 自动指向项目根目录，无需切换工作目录。

```bash
# 列出所有目的地及景点数量
node <skill目录>/scripts/list_spots.js

# 列出某目的地的完整景点列表
node <skill目录>/scripts/list_spots.js 南京

# 仅输出景点名称与基本级别（简要模式）
node <skill目录>/scripts/list_spots.js 南京 --brief

# 输出 JSON 格式，便于后续程序处理
node <skill目录>/scripts/list_spots.js 西安 --json
```

说明：如果当前环境 `node` 不在 PATH 中，可使用 WorkBuddy 安装的 Node 绝对路径（如 `/home/chenjinkai/.workbuddy/binaries/node/versions/20.18.0/bin/node`）。

### 步骤 3：呈现结果

- 默认以编号列表向用户呈现，保留脚本输出中的 `★热门` 标记（来自 `destinations.js` 的 `hints` 配置）。
- 用户需要进一步了解某景点时，提示其点击网站对应条目，或调用 `spot-intro-generator` 生成/扩写介绍。

## 资源

- `scripts/list_spots.js`：景点列表提取脚本，数据来源于根目录 `destinations.js` 与各目的地 `*.js` 文件。
