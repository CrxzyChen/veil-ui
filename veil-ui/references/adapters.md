# 把设计参数接入项目

需要交互组件时，先读 [组件库接入](components.md)。本页提供已有控件保留实现时使用的独立主题映射。

[原始参数](../assets/tokens.json) 对应 Veil 05。示例取了若干工程近似值，包括背景柔光位置、对角渐变方向、实色回退、轮廓加强与白字底色。品牌图形用 accent，文字用 link，白字实心按钮用 action 或 label 渐变。若原项目已经有主题生成器，将所需角色映射到它，保持一个维护入口。

## Web、Electron、Tauri 与 WebView

示例文件位于 [Web 主题目录下的 veil.css](../assets/web/veil.css)。按需将 `tokens.css`、`veil.css`、`aliases.css` 接入现有样式构建系统。前两项提供值与组件样式，最后一项将三组示例 CSS 变量指向 Veil。只有同时标记 `data-v-alias` 才启用别名。用应用主题状态驱动 `data-v-theme`，避免两套偏好各自持久化。

```html
<link rel="stylesheet" href="./tokens.css">
<link rel="stylesheet" href="./veil.css">
<link rel="stylesheet" href="./aliases.css">
<section data-veil="image" data-v-theme="dark" data-v-alias>
  <div class="v-surface v-tool" role="group" aria-label="比较选项">
    <button class="v-btn" type="button" aria-pressed="true">并排</button>
    <button class="v-btn" type="button" aria-pressed="false">叠加</button>
    <label for="zoom">缩放百分比</label>
    <input class="v-field" id="zoom" inputmode="decimal" value="100">
    <button class="v-btn v-primary" type="button">采纳</button>
  </div>
</section>
```

这是主题接线示例。逻辑由项目的 Vue、React 或 WebView 组件负责，使用现有命令替代示例按钮。模式按钮在现有选择器中体现选中态，或采用 `v-icon` 加 `aria-pressed`。菜单、弹窗与表格沿用项目有键盘语义的组件，再套皮肤和焦点。普通 `disabled`、`aria-invalid`、`aria-selected`、`aria-pressed`、`aria-busy` 要和业务状态一致。仅靠 CSS 无法阻止重复提交。

- `data-veil` 取 `forge / image / wenque / novel / node`。用同一根上的 `data-v-size="pc|pad|phone"` 覆盖窗口推断，适合分屏。键盘和触控另按输入方式判定。弹窗 Portal 或 Teleport 若在主题容器之外，需要同步属性到挂载容器。
- `v-surface` 是正文承载层，追加 `v-dock / v-tool / v-sheet` 切换材质。把 `data-v-solid` 加在主题根上，或把 `v-opaque` 加在一个面板上，启用实色回退。底图或柔光放在单独的背后图层。可直接打开技能目录里的 `assets/examples/Wenque.html` 查看 Web 组件接线。
- `v-btn` 可追加 `v-primary / v-compact / v-danger`。`v-icon` 配内联 SVG，按钮本体提供 `aria-label`。`v-field` 在表单里关联 label 和帮助、错误说明。`v-option` 用于带选择语义的列表行。避免裸标签全局重置。检查原有选择器是否写死 `color-scheme: dark` 或具体色值。
- 从宿主的深浅偏好读取状态，映射到 dark 或 light。依赖旧变量的子组件要查计算样式，不能假设覆盖了根变量就能改完整页。

## 原生 Android

[VeilTokens.kt](../assets/android/VeilTokens.kt) 生成通用颜色、渐变与尺寸。[VeilMaterial.kt](../assets/android/VeilMaterial.kt) 提供 Compose Material 3 的配色和面板扩展。在项目 UI 模块中复用，调整包名。保留原主题外部 API、字体资源和现有的系统偏好来源。

```kotlin
// 在现有的 @Composable 主题入口内，dark 来自产品当前主题。
val p = veilColors("novel", dark)
MaterialTheme(colorScheme = veilScheme("novel", dark), typography = type) {
    Box(Modifier.veilSurface("novel", dark, "body", solid = reduceTransparency)) {
        Text(text = chapterTitle, color = p.ink)
    }
}
```

示例中 `chapterTitle`、`type` 和 `reduceTransparency` 来自宿主。`veilSize(widthDp)` 按可用宽度选尺寸，文本仍用 sp，触控图标容器可用 `veilIconTarget`。`Ink.text / muted / accent / solid / line` 分别接 `p.ink / sub / link / action / line`。巡燕的 `CanvasColor / Panel / Accent / Bad / Hair` 可接 `p.base / panel / link / error / line`，先核对当前分支命名。补齐宿主实际使用的 Material 扩展角色。实色回退由应用传入。透明渐变应置于低频或单独模糊的背景上，示例不对屏幕后方做实时抓帧，也不对正文调用 blur。

## 图标与组件参考

在技能目录运行下列命令。导出到已存在的目录，工具拒绝覆盖同名文件。

```shell
python -X utf8 -B scripts/veil.py icon 蒙版
python -X utf8 -B scripts/veil.py icon I31 --out mask-brush.svg
python -X utf8 -B scripts/veil.py icon F29 --variant dark --out extrude-dark.svg
python -X utf8 -B scripts/veil.py part 主按钮
python -X utf8 -B scripts/veil.py part ButtonsDark04 --out reference-focus.svg
```

B001–B180 为通用图标，F01–F64 为 Forge，I01–I64 为 ImageStudio。默认导出 `mono`，Web 内联时继承 currentColor。外链图片或双彩图标使用 `light / dark` 并随主题切换。选中时优先用适配前景色的单色版。Compose 按项目方式转为矢量资源并保留 viewBox、轮廓和描边，对照 18 / 20 / 24 尺寸验收。不要将整个图标库或画板打包进软件。

`assets/parts.zip` 内是独立状态稿，`references/parts.json` 给出原始宽高和额外留边 pad。计算控件几何时扣除留边。无需运行脚本也可按编号直接打开两个压缩包。

## 版本维护

由设计规范维护者修改 `assets/tokens.json` 后运行 `python -X utf8 -B scripts/build.py --write`，只重写本份生成的 `web/tokens.css` 与 `android/VeilTokens.kt`。不带 `--write` 时只检查一致性。若项目已经复制了生成物，将差异按项目流程更新并验证。多个仓库使用同一版本，升级时比对本地改动。不要让两份手改生成文件同时成为设计基准。

