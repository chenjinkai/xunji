# 景点数据优化操作手册

## 1. 定位真实生效图片

数据文件末尾的 `spotImages` 自动块会在文件加载时覆盖 `spot.images` 以及子项 `images`：

```js
(function (map) {
  window.DESTINATION_DATA.nanjing.spots.forEach(function (spot) {
    if (map[spot.name]) spot.images = map[spot.name];
    (spot.subspots || []).concat(spot.relics || []).forEach(function (item) {
      if (map[item.name]) item.images = map[item.name];
    });
  });
})(window.DESTINATION_DATA.nanjing.spotImages);
```

因此替换图片必须同时改三处：

1. 景点或子项源数据里的 `image` / `images`
2. `spotImages` 自动块里的同名键
3. 自动块结束后的覆盖 IIFE（防止以后重新爬取时旧图被写回）

## 2. 从百度百科取候选图片

用 WebFetch 抓词条页：

```text
URL: https://baike.baidu.com/item/<词条名>
提示词: 列出页面中所有 bkimg.cdn.bcebos.com 开头的图片 URL，每行一个原样输出，最多 6 个
```

从结果中提取图片 ID，拼成直链并实际打开验证：

```text
https://bkimg.cdn.bcebos.com/pic/<图片ID>
```

优先选择主体清晰、留白少、能反映条目名称的照片。Wikimedia Commons 可作为备选源。

## 3. 用浏览器 Canvas 裁切并生成 WebP

先启动临时服务：

```bash
node <skill目录>/scripts/image_server.js 8125 assets
```

打开 `http://127.0.0.1:8125/`，用 `BrowserCDP` 的 `Runtime.evaluate` 执行以下脚本（按需修改 `SRC`、`TOP`、`BOTTOM`、`WIDTHS`、`NAME_PREFIX`）：

```js
(async () => {
  try {
    const SRC = 'https://bkimg.cdn.bcebos.com/pic/<图片ID>';
    const TOP = 70;
    const BOTTOM = 20;
    const WIDTHS = [600, 480];
    const QUALITY = 0.84;
    const PORT = 8125;
    const NAME_PREFIX = 'nanjing/spot-feature'; // 保存到 assets/<目的地id>/ 子目录
    const out = [];

    for (const w of WIDTHS) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = SRC;
      await img.decode();

      const cropH = img.naturalHeight - TOP - BOTTOM;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = Math.round(cropH * w / img.naturalWidth);
      const ctx = canvas.getContext('2d');
      ctx.filter = 'contrast(1.04) saturate(1.06)';
      ctx.drawImage(img, 0, TOP, img.naturalWidth, cropH, 0, 0, canvas.width, canvas.height);

      const data = canvas.toDataURL('image/webp', QUALITY);
      const response = await fetch(
        'http://127.0.0.1:' + PORT + '/save?name=' + NAME_PREFIX + '-' + w + '.webp',
        { method: 'POST', body: data }
      );
      out.push(w + ':' + response.status + ':' + canvas.width + 'x' + canvas.height + ':' + data.length);
    }
    return out.join(' | ');
  } catch (error) {
    return 'ERROR ' + error.message;
  }
})()
```

若报错 `The source image cannot be decoded`，说明目标站点不允许跨域取画布。改为直接浏览器打开该图片 URL，在同一图片页用 `document.querySelector('img')` 作为源图执行 Canvas，再 POST 到本机 `127.0.0.1`；Chrome 将 localhost 视为可信来源，通常不会被混合内容策略拦截。

生成后核对：

```bash
file assets/<NAME_PREFIX>-*.webp
du -h assets/<NAME_PREFIX>-*.webp
```

## 4. 命名与响应式宽度

本地图片统一保存到 `assets/<目的地id>/` 子目录，例如 `assets/nanjing/citywall-gate-960.webp`。`app.js` 的 `buildResponsiveSource` 会为本地 `assets/<目的地id>/xxx-<数字>.webp` 自动生成同前缀的 `srcset`。常用档位：

- 卡片小图：`-480.webp`
- 中等内容图：`-600.webp`
- 详情页主图：`-960.webp`

不要生成超过源图实际宽度的档位，避免无意义放大。

## 5. 清理重复看点的判定规则

- 名称完全相同：直接保留信息更完整的一条。
- 名称包含关系（如“明远楼”与“江南贡院明远楼”）：保留更具体、标签更准确、`stories` 更多的一条。
- 合并前逐项比较 `desc`、`tags`、`figures`、`stories`，把被删条目的独有信息并入保留项。
- 删除 `spotImages` 中已无对应条目的键。
- 页面层 `buildChildren` 虽已按名称去重，但数据源也必须清理，避免长期积累。

## 6. 覆盖块模板

放在 `/* === feature-spots:auto:end === */` 之后：

```js
/* <目的地>: 使用本地优化图片，避免自动块覆盖 */
(function () {
  var data = window.DESTINATION_DATA.<destId>;
  var spot = data.spots.find(function (item) { return item.id === '<spotId>'; });
  if (spot) spot.images = ['assets/<主图名>-960.webp'];

  var child = data.spots.reduce(function (found, item) {
    return found || (item.subspots || []).concat(item.relics || []).find(function (sub) {
      return sub.name === '<看点名称>';
    });
  }, null);
  if (child) child.images = ['assets/<看点图名>-600.webp'];
})();
```

多个子项时重复 `reduce` 查找，或改为先构建名称到图片的映射再遍历赋值。

## 7. 验证清单

```bash
node --check <数据文件.js>
git diff --check
node <skill目录>/scripts/inspect_spot.js <数据文件.js> <目的地id> <景点id或名称>
node <skill目录>/scripts/inspect_spot.js <数据文件.js> <目的地id> <景点id或名称> --json
```

浏览器验证：

1. 禁用缓存后打开 `#<目的地id>/<景点id>`。
2. 检查主图或卡片的 `currentSrc` 是否指向本地优化图。
3. 检查 `srcset` 是否包含预期宽度档位。
4. 检查看点卡片数量与去重后的条目数一致。
5. 清空控制台后重载，确认无应用报错。
6. 完成后关闭临时图片服务，并恢复浏览器缓存设置。
