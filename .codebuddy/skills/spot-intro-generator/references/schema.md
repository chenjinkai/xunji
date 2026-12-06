# 寻迹（xunji）景点知识库 Schema 与写作规范

本文件描述 `nanjing.js` / `xian.js` 中 `window.DESTINATION_DATA.<目的地>.spots` 的数据结构与文风要求。生成景点介绍前先读取本文件。

## 顶层结构

```js
window.DESTINATION_DATA = window.DESTINATION_DATA || {};
window.DESTINATION_DATA.nanjing = {
  id: "nanjing",
  name: "南京",
  pinyin: "nanjing",
  spots: [ /* spot 对象 */ ]
};
```

目的地与数据文件的映射见项目根目录 `destinations.js`。新增目的地时需同时修改该文件。

## spot 对象字段

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `id` | string | 是 | 小写拼音或英文，如 `mingxiaoling`、`bingmayong`、 `dayanta` |
| `isMuseum` | boolean | 否 | 博物馆/遗址博物馆类景点设为 `true` |
| `name` | string | 是 | 景点正式名称 |
| `aliases` | string[] | 是 | 俗称、旧称、简称，便于搜索命中 |
| `location` | string | 是 | 省市区 + 具体位置，如 `南京市玄武区钟山南麓` |
| `image` | string | 是 | 主图 URL（与 `images[0]` 一致） |
| `images` | string[] | 是 | 图片 URL 数组，至少 1 张 |
| `level` | string | 是 | 级别，多个用 ` · ` 连接，如 `世界文化遗产 · 全国重点文物保护单位` |
| `era` | string | 是 | 年代，如 `明洪武十四年（1381）始建` |
| `intro` | string | 是 | 综合介绍，150—250 字 |
| `subspots` | object[] | 是 | 小景点列表，可为 `[]` |
| `highlights` | string[] | 是 | 3 条短语，每条 6—14 字 |
| `relics` | object[] | 是 | 文物/看点列表，2—4 项 |

### subspots 元素

```js
{
  name: "方城明楼",
  type: "spot",                    // 固定为 "spot"
  tags: ["小景点", "明孝陵"],       // 第二项为所属景点名
  desc: "……具体说明其看点与位置……", // 避免空洞套话
  images: ["图片URL"],
  figures: [],
  stories: []
}
```

### relics 元素

```js
{
  name: "神道石象路",
  images: ["图片URL"],
  tags: ["明代", "石雕", "神道"],   // 朝代 / 类别 / 特征
  desc: "……120—200 字，讲清形制、工艺与价值……",
  figures: [
    { name: "朱元璋", role: "明太祖", note: "……与本景点的关联，1—2 句……" }
  ],
  stories: [
    { title: "故事标题", detail: "……80—150 字，有细节、有画面……" }
  ]
}
```

`figures` 与 `stories` 在无合适内容时可为空数组 `[]`，但每个非空元素字段必须齐全。

## 写作规范

1. **事实准确**：年代、尺寸、数量、人物、级别必须有依据。资料不足时用 `web_search` / `web_fetch` 核实；无法确认的内容不要编造，宁可留空或标注待考。
2. **专名与引文**用中文书名号式引号 `『』`，如 `『南京最美600米』`、`『因山为陵』`。
3. **intro** 按"地理位置 → 历史沿革 → 核心特色 → 文化地位"顺序写，信息密度高，避免抒情。
4. **desc** 写具体：形制、材质、工艺、出土/建造背景、现存状态、价值。不要使用"是XX内最值得细看的组成部分之一"这类空洞套话。
5. **stories** 要有具体情节或细节（时间、人物、数字、发现经过），标题简洁有画面感。
6. **语言**：简体中文，书面但可读，避免使用 emoji。
7. **图片**：优先使用 Wikimedia Commons 缩略图或项目现有图源格式；无法确认的 URL 不要编造，留 `[]` 并在交付时提示用户补充。

## 命名与别名约定

- `id` 用小写拼音，专名可保留英文（如 `fuzimiao`、`baochuanchang`）。
- `aliases` 至少包含常见简称与俗称，如明孝陵含 `孝陵`、`朱元璋陵`、`神道石象路`。
- `highlights` 用名词性短语，不写完整句子。

## 现有条目参考

生成前读取对应知识库文件中的 1—2 个已有条目（如 `nanjing.js` 的 `mingxiaoling`、`xian.js` 的 `bingmayong`），对齐字段完整度与文风，但内容不要复制。
