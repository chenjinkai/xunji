---
name: spot-intro-generator
description: 根据「目的地 + 景点名称」生成符合寻迹（xunji）网站知识库 schema 的完整景点介绍条目（spot 对象），可直接写入 nanjing.js / xian.js 等 DESTINATION_DATA 文件。当用户要求为某目的地下的景点生成、补写或扩写介绍、文物条目、亮点或故事，且需要与现有知识库格式保持一致时使用本技能。
---

# 景点介绍生成器（Spot Intro Generator）

## 概述

为寻迹网站生成可直接落地的景点数据条目。输出是一个完整的 `spot` 对象，字段结构、图片格式与写作风格均与项目现有知识库一致，生成后可经校验脚本检查并写入对应目的地文件。

## 使用场景

- 用户给出目的地和景点名，要求生成景点介绍
- 需要补写知识库中缺失的景点条目，或扩写已有条目的 `intro`、`relics`、`stories`
- 需要新增 `subspots`、`figures`、`highlights` 且要求格式与现有数据一致

## 工作流程

### 步骤 1：确认输入与目的地文件

- 从用户请求中提取目的地和景点名称；缺少时先询问。
- 读取项目根目录 `destinations.js`，确认目的地 id 与数据文件映射（如 `nanjing` → `nanjing.js`）。
- 读取对应知识库文件，确认该景点是否已存在：已存在时询问是"修订"还是"新增"，避免重复 id。

### 步骤 2：查阅 schema 与写作规范

- 读取 `references/schema.md`，掌握字段结构、取值约定与文风要求。
- 以 `assets/spot-template.js` 为起点填充内容。
- 读取目标知识库文件中 1—2 个已有条目对齐风格，但不要复制其内容。

### 步骤 3：收集并核实资料

- 优先使用用户提供的资料。
- 资料不足时用 `web_search` / `web_fetch` 核实年代、尺寸、数量、人物、级别、文物背景等事实。
- 无法确认的内容不要编造；图片 URL 无可靠来源时留空数组并在交付时提示补充。

### 步骤 4：生成条目

- 按 schema 输出完整 `spot` 对象，`id` 用小写拼音且不与现有条目冲突。
- `intro` 150—250 字；`highlights` 3 条；`relics` 2—4 项。
- 每个 `relics` 项至少包含 `name`、`images`、`tags`、`desc`、`figures`、`stories`；`desc` 写具体形制与价值，不用空洞套话；`stories` 有具体细节。
- 专名与引文用 `『』`，简体中文，不使用 emoji。

### 步骤 5：校验并交付

- 将生成的条目保存为临时 `.js` 文件，运行校验脚本：

```bash
node <skill目录>/scripts/validate_spot.js <临时文件.js>
```

- 校验通过后，以代码块形式将条目呈现给用户，并根据用户要求写入知识库文件。
- 若已写入，再对完整知识库文件运行一次校验：

```bash
node <skill目录>/scripts/validate_spot.js <知识库文件.js> <目的地id> <景点id>
```

- 交付时说明是否需要补充图片 URL，并列出核实过的关键事实来源。

## 资源

- `references/schema.md`：知识库数据结构、字段规范与写作要求
- `assets/spot-template.js`：可直接复制填充的景点条目模板
- `scripts/validate_spot.js`：结构完整性校验脚本（Node.js）
