# Veil UI 1.0.0

Veil 05.1 的可复用组件库。PC、Pad 和手机共用 28 个组件名、5 套产品主题和 308 个图标编号。Web、React 和 Vue 共用同一套浏览器实现。Android 使用原生 Jetpack Compose。

**[工作台入口文件](index.html)**　·　[组件与事件速查](API.md)　·　[工作场景指南](veil-ui/references/products.md)　·　[Agent 操作规范](veil-ui/SKILL.md)

完整解压后直接打开 `index.html`。可以拖动棱镜，切换工具、材质、主题和透明度，编辑名称，撤销并测试保存失败后的重试。在任意页面点「查看代码」，选择组件与调用方式。图标页可以按功能、编号或英文名搜索，下载随文字变色的 SVG。示例数据只在当前页面有效。工作台不连接业务服务。

![工作台浅色示例](preview/overview-light.png)

[深色工作台](preview/overview-dark.png)　·　[Pad 布局](preview/overview-pad.png)　·　[手机布局](preview/overview-phone.png)

## 让 Agent 使用

在同一工作空间里，把本目录中的 `veil-ui/SKILL.md` 指给 Agent 即可。下面这段可以直接作为任务说明，替换产品、范围和验收场景。

> 使用 $veil-ui 和随附组件库，处理 ImageStudio 的双图复核工具栏。读 image 的 PC 与 Pad 深浅色参考图，先核对实际命令、当前主题和组件入口。并排、叠加、分屏互斥，同步缩放独立。保留快捷键、原片查看、画布面积和采纳回调。用相同素材与窗口宽度核对改动前后截图，验证键盘与触控，列出未验证项。只改这一处。

仅出稿时写明「只出设计稿，不改工程」。若不在已绑定的项目中，用本地 `veil-ui/SKILL.md` 的实际路径代替 `$veil-ui`。技能可单独工作，内含参考图、图标、主题、组件发行件、示例和脚本。

对希望长期使用 Veil 的项目，可在本包根目录执行以下命令。第一行预览，第二行才会复制技能到指定仓库的 `.agents/skills/veil-ui` 并向根目录 `AGENTS.md` 追加限定范围的使用指引。自行替换示例路径 `../sample-project`。需要 Python 3.9 或更高版本。

```powershell
python -X utf8 -B .\bind.py --repo '../sample-project' --product image
python -X utf8 -B .\bind.py --repo '../sample-project' --product image --apply
```

默认只覆盖明确要求使用 Veil 的任务与已迁移界面。希望新建的独立页面也默认采用它时，在两条命令中都加入 `--new-ui`。已有同名技能或规则内容不同时脚本会停止，保留原件供对照合并。绑定不安装应用依赖，不改业务代码。绑定后，在该项目的新任务里调用 `$veil-ui`。

```powershell
python -X utf8 -B .\veil-ui\scripts\veil.py brief forge pc workspace
python -X utf8 -B .\veil-ui\scripts\veil.py component VeilSlider react --product forge
python -X utf8 -B .\veil-ui\scripts\veil.py component VeilSelect vue --product image --dark
python -X utf8 -B .\veil-ui\scripts\veil.py component VeilButton android --product novel
python -X utf8 -B .\veil-ui\scripts\veil.py icon 蒙版
python -X utf8 -B .\veil-ui\scripts\veil.py check
```

## 按产品选择入口

| 应用 | 产品键 | 可复用示例 | 接入时保留 |
| --- | --- | --- | --- |
| Forge Studio | `forge` | [React 对象检查器](examples/ForgeInspector.tsx) | 工具模式、变换、撤销链和保存回调 |
| ImageStudio | `image` | [Vue 双图复核](examples/ImageReview.vue) | 比较方式、缩放联动、候选和采纳 |
| 问雀 | `wenque` | [离线 WebView 输入区](examples/Wenque.html) | 键盘、流式回复、原有桥接和滚动位置 |
| 织章 / NovelStudio | `novel` | [Compose · ChapterPanel](examples/NativePanels.kt) | 编辑草稿、章节切换、正文排版和保存确认 |
| 巡燕 / NodeTern | `node` | [Compose · NodePanel](examples/NativePanels.kt) | 筛选、在线率、刷新、无数据和异常可见性 |

示例展示局部组件组合。命令、存储、网络、权限、历史记录和窗口布局由宿主负责。迁移前先核对所在工程的实际分支、现有主题约定和依赖版本。先在一个面板内验收，保持未迁移区域的外观和行为。

## Web、React 与 Vue

将 [本地 npm 包](packages/veil-kit-ui-1.0.0.tgz) 放入项目 `vendor/`，在项目根目录安装。保留该文件供后续依赖安装使用。包未发布到公共注册表。

```sh
npm install ./vendor/veil-kit-ui-1.0.0.tgz
```

在浏览器入口加载一次公共样式。React 19 使用 `@veil-kit/ui/react`，Vue 3.5 使用 `@veil-kit/ui/vue`。两个适配器都注册同一套自定义元素。服务端渲染项目只在客户端加载组件入口。无框架的打包项目可直接 `import '@veil-kit/ui'`。

```tsx
import '@veil-kit/ui/style.css'
import { VeilButton } from '@veil-kit/ui/react'

export function SaveAction({ onSave }: { onSave: () => void }) {
  return (
    <section data-veil="forge" data-v-theme="light">
      <VeilButton kind="primary" label="保存更改" icon="B068" onClick={onSave} />
    </section>
  )
}
```

普通 HTML 或 WebView 可以把 [web/dist](web/dist/) 复制到网页旁边，直接使用下列两个文件。使用支持 Custom Elements、Shadow DOM、dialog 和 ElementInternals 的现代浏览器。旧版 WebView 需在目标系统验证表单和浮层行为。

```html
<link rel="stylesheet" href="./dist/veil.css">
<script defer src="./dist/veil.global.js"></script>
<section data-veil="image" data-v-theme="dark">
  <veil-surface kind="tool">
    <veil-switch label="同步缩放" checked></veil-switch>
  </veil-surface>
</section>
```

把 `data-veil` 和 `data-v-theme` 放在目标区域共同祖先上，传送到区域外的弹层也需要同一组主题属性。可选 `data-v-solid` 减少透明效果，`data-v-alias` 映射既有项目的部分 CSS 变量。主题由宿主统一驱动。Web 在可用时使用背景模糊，缺少支持时使用实色面板。

## Android Compose

[预编译 AAR](packages/veil-ui-1.0.0.aar) 与 [Android 源码模块](android/) 任选其一。AAR 放到应用模块的 `libs/`，宿主启用 Compose 与 Kotlin Compose 插件，并配置相应依赖。直接引入 AAR 时不会自动添加下列依赖。宿主已有 BOM 时先沿用项目依赖管理并验证兼容性。

```kotlin
dependencies {
    implementation(files("libs/veil-ui-1.0.0.aar"))
    implementation(platform("androidx.compose:compose-bom:2025.04.01"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.foundation:foundation")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.activity:activity-compose:1.10.1")
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.tracing:tracing:1.2.0")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.9.0")
}
```

```kotlin
import androidx.compose.runtime.Composable
import veil.ui.*

@Composable
fun ChapterAction(dark: Boolean, widthDp: Int, onSave: () -> Unit) {
    VeilTheme("novel", dark, widthDp) {
        VeilSurface { VeilButton("保存章节", onSave, icon = "B068") }
    }
}
```

传入实际窗口可用宽度。Compose 面板使用半透明渐变与细边缘，没有实时背景模糊。复杂画布或高频图像上可传 `solid = true`。选单在窄窗口转为底部面板。业务层管理选择状态、异步请求与弹窗的显示和关闭。

## 设计与验收

- [设计参数](tokens.json) 和 [组件规范](veil-ui/references/design.md) 定义间距、颜色、材质与尺寸。窗口宽度小于 768 使用手机档，768 至 1279 使用 Pad 档，1280 及以上使用 PC 档。Web 可用 `data-v-size="pc"`、`"pad"` 或 `"phone"` 强制指定控件密度。工作台顶栏设备按钮仅切换控件尺寸，完整排版跟随实际窗口宽度。
- [图标索引](svg/index.json) 收录 180 个通用、64 个 Forge、64 个 ImageStudio 图标。`svg/mono` 适合内联后跟随文字色，`light` 和 `dark` 适合需要固定颜色的素材。三套共 924 份 SVG。按编号匹配业务语义，图标按钮要给出可读名称。
- [产品验收清单](veil-ui/references/review.md) 覆盖密度、无障碍、状态和真实操作。预览页只验证组件本身。真实软件还应在相同场景下核对功能、可见行数、快捷键、焦点、错误恢复、触控和内容像素。

## 重建和测试

| 内容 | 方法 |
| --- | --- |
| Web 分发文件 | 在 `web/` 中执行 `npm install`、`npm run build`，需要压缩包时执行 `npm pack` |
| Android Release | 在 `android/` 中用本机 Gradle 8.9 执行 `gradle assembleRelease`。构建使用 JDK 17 工具链、Kotlin 2.1.21、AGP 8.7.3、compileSdk 35、minSdk 23 |
| 浏览器回归 | 安装 Python Playwright 与 Chromium 后在本包根目录执行 `python -X utf8 -B tests/browser.py` |
| 设计与发行件 | 在根目录执行 `python -X utf8 -B veil-ui/scripts/veil.py check`。`checksums.json` 记录交付文件的 SHA-256 |

本版在 Chromium 验证了 6 个页面、10 种窗口宽度下的横向溢出、主要键盘和触控流程、SVG 下载、React 与 Vue 挂载。Compose 已生成 Release AAR，并使用该 AAR 编译两组示例和 28 个组件片段。尚未完成 Android 真机、各产品实际分支或所有浏览器的验证。
