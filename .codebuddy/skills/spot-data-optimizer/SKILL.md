---
name: spot-data-optimizer
description: 优化寻迹（xunji）项目已有景点数据：检查并合并重复或语义重叠的看点，替换与景点不符的图片，裁切提亮后生成本地 WebP 多尺寸资源，并把修改写回 nanjing.js / xian.js 等 DESTINATION_DATA 文件且防止自动块覆盖。当用户反馈某景点图片不合适、看点重复、需要清理或优化已有景点数据时使用本技能。
---

# 景点数据优化器（Spot Data Optimizer）

## 概述

针对已收录景点做“质量修复”：定位真实生效的数据与图片、替换或优化图片、清理重复看点、写回数据文件并验证。仅处理已有条目，不负责新增景点；新增景点使用 `spot-intro-generator`，批量爬取使用 `destination-spot-list`。

## 使用场景

- 用户反馈某景点或看点的图片“不好”“不合适”“不是那个东西”
- 用户要求检查某景点看点是否重复，或要求合并/清理重复条目
- 需要为已有景点替换主图、子项图，并生成本地响应式图片
- 自动爬取后的数据需要人工去重、纠错或加固覆盖

## 工作流程

### 步骤 1：定位景点与真实生效的数据

- 读取项目根目录 `destinations.js`，确认目的地 id 与数据文件映射（如 `nanjing` → `nanjing.js`）。
- 用检查脚本列出该景点的 `subspots`、`relics`、名称重复与语义重叠、图片映射：

```bash
node <skill目录>/scripts/inspect_spot.js <数据文件.js> <目的地id> <景点id或名称>
```

- 必须确认文件末尾 `spotImages` 自动块会覆盖 `spot.images` 及子项 `images`；只改源字段不会生效。
- 读取 `app.js` 的 `buildChildren`，了解页面会按名称去重并最多展示 20 条；数据层仍需自己清理。

### 步骤 2：判断图片问题并选材

- 打开本地页面截图确认当前图片实际问题（内容不符、太暗、留白过多、重复用图等）。
- 选材优先级：用户指定素材 > 百度百科词条图（`bkimg.cdn.bcebos.com/pic/<id>`）> Wikimedia Commons > 其他可核实来源。
- 用 `WebFetch` 抓百度百科词条页，提示词：“列出页面中所有 bkimg.cdn.bcebos.com 开头的图片 URL，每行一个原样输出，最多 6 个”；从结果中提取图片 ID 并直接访问 `https://bkimg.cdn.bcebos.com/pic/<id>` 验证。
- 不生成伪造的真实景点图片；只做裁切、提亮、缩放、格式转换。

### 步骤 3：生成优化图片

- 启动临时图片处理服务（仅监听本机）：

```bash
node <skill目录>/scripts/image_server.js 8125 <项目根目录>/assets
```

- 用浏览器打开 `http://127.0.0.1:8125/`，按 `references/optimization-playbook.md` 中的 Canvas 脚本裁切并回传 WebP。
- 命名约定：`assets/<目的地id>/<语义化名称>-480.webp`、`-600.webp`、`-960.webp`；本地图片必须保存到对应目的地子目录。宽度档位须与 `app.js` 的 `RESPONSIVE_WIDTHS` 匹配，浏览器才能自动生成 `srcset`。
- 生成后用 `file` / `du -h` 核对尺寸和体积，并用截图确认视觉效果。

### 步骤 4：清理重复看点

- 用 `inspect_spot.js` 的结果识别两类重复：
  - 完全重复：`subspots` 与 `relics` 中存在同名条目。
  - 语义重叠：一个名称包含另一个，如“明远楼”与“江南贡院明远楼”。
- 合并原则：保留名称最具体、`desc` 最完整、`stories` / `figures` 最多、标签最准确的条目；把被删条目的独有信息并入保留项后再删除。
- 删除已无对应条目的 `spotImages` 键，减少无效数据。

### 步骤 5：写回数据并加固覆盖

- 修改数据文件中的源 `images` / `image` 字段。
- 同步修改 `spotImages` 自动块中同名键的图片数组。
- 在 `/* === feature-spots:auto:end === */` 之后追加覆盖 IIFE，模板见 `references/optimization-playbook.md`；防止以后重新运行爬取技能时旧图被写回。
- 保持简体中文、`『』` 专名格式与现有数据风格一致。

### 步骤 6：验证并交付

```bash
node --check <数据文件.js>
git diff --check
node <skill目录>/scripts/inspect_spot.js <数据文件.js> <目的地id> <景点id或名称>
```

- 在浏览器禁用缓存后打开 `#<目的地id>/<景点id>`，确认：
  - 轮播/卡片 `currentSrc` 指向优化后的本地图片，`srcset` 包含预期宽度档位
  - 看点卡片数量等于去重后的条目数，无重复名称
  - 控制台无应用报错
- 交付时说明：替换了哪些图片、合并了哪些重复条目、新增了哪些文件、验证结果。

## 资源

- `scripts/inspect_spot.js`：列出景点看点、重复名称、语义重叠与图片映射（Node.js）
- `scripts/image_server.js`：本机临时图片回传服务，供浏览器 Canvas 生成本地 WebP（Node.js）
- `references/optimization-playbook.md`：图片选材、Canvas 裁切脚本、覆盖块模板与验证细节
