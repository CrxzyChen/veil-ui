# Veil UI

**面向 Codex 的跨端 UI 设计技能与组件库** · 设计 05.1 · 组件 1.0.0

**[在线打开组件工作台 ↗](https://crxzychen.github.io/veil-ui/)** · [按钮与工具](https://crxzychen.github.io/veil-ui/#buttons) · [输入与选择](https://crxzychen.github.io/veil-ui/#fields) · [导航与数据](https://crxzychen.github.io/veil-ui/#data) · [弹窗与反馈](https://crxzychen.github.io/veil-ui/#feedback) · [图标库](https://crxzychen.github.io/veil-ui/#icons)

Veil 给专业工具保留紧凑的工作区，把半透明材质用在侧栏、工具条和弹层。图像、正文与画布保持清晰。PC、Pad 和手机共用同一套设计参数，并分别照顾键盘、鼠标与触控。

[安装技能](#安装技能) · [下载完整仓库](https://github.com/CrxzyChen/veil-ui/archive/refs/heads/main.zip) · [离线工作台与开发指南](GUIDE.md) · [组件 API](API.md) · [图标索引](svg/index.json)

<a href="https://crxzychen.github.io/veil-ui/" aria-label="打开 Veil UI 在线组件工作台">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="preview/overview-dark.png">
  <img alt="Veil UI 组件工作台，左侧为组件索引，中间为材质交互预览，右侧为对象检查器" src="preview/overview-light.png" width="100%">
</picture>
</a>

[浅色](preview/overview-light.png) · [深色](preview/overview-dark.png) · [Pad](preview/overview-pad.png) · [手机](preview/overview-phone.png)

## 安装技能

将下面的指令发送给支持 `$skill-installer` 的 Codex。

```text
请使用 $skill-installer 安装 https://github.com/CrxzyChen/veil-ui/tree/main/veil-ui 中的 veil-ui 技能。
```

也可以下载仓库，把含有 [SKILL.md](veil-ui/SKILL.md) 的 `veil-ui/` 子目录复制到 `$CODEX_HOME/skills/veil-ui/`。默认目录为 `~/.codex/skills/veil-ui/`。已有同名技能时先对照本地修改。安装只需要这个子目录，无需向项目添加代码或全局修改设计偏好。

## 试一次设计任务

在新任务中输入以下任一段文字。

> 使用 $veil-ui 设计一款照片复核工具。给出 PC 和 Pad 的深浅色完整界面，保留工具密度。并排、叠加、分屏三种模式互斥，同步缩放独立。只出设计稿。

> 使用 $veil-ui 实现章节编辑面板。复用 Compose 组件，处理中文输入、标题校验和保存失败后保留草稿。验证手机竖屏与平板分屏。

## 包含的资源

| 资源 | 内容 |
| --- | --- |
| [设计规范](veil-ui/references/design.md) | 5 组配色、3 种尺寸、深浅主题、半透明材质与实色回退 |
| [参考画板](veil-ui/references/boards.json) | 106 张整屏与组件参考图，另含 578 个独立状态样例 |
| [图标](svg/) | 308 个编号，覆盖通用、场景编辑和图像处理。单色、浅色与深色共 924 份 SVG |
| [示例](examples/) | 28 个组件，提供 HTML、React、Vue 和 Compose 共 112 个调用片段 |
| [Web](web/) 与 [Android](android/) | 组件源码、构建配置、[发行件](packages/)和[浏览器回归测试](tests/browser.py) |

[工作场景指南](veil-ui/references/products.md) 覆盖专业编辑器、图像工作台、对话学习、长文编辑和状态监控。画板与示例数据用于演示，仓库不包含这些应用的业务工程。

## 本地预览与校验

完整解压仓库后，双击 `index.html`。在「查看代码」中可选择组件和框架，在「图标库」中可搜索和导出 SVG。工作台可离线使用。

在仓库根目录运行以下命令可以检查资源或按需提取示例。查询工具只依赖 Python 3.9 及以上版本的标准库。

```sh
python -X utf8 -B veil-ui/scripts/veil.py check
python -X utf8 -B veil-ui/scripts/veil.py brief image pad workspace
python -X utf8 -B veil-ui/scripts/veil.py component VeilSelect vue --product image --dark
python -X utf8 -B veil-ui/scripts/veil.py icon F29
```

工作台已通过 Chromium 下的布局和主要交互检查。Android 已生成 Release AAR 并编译示例，尚未在真机上验证。原生面板使用渐变与半透明描边，不含实时背景模糊。
