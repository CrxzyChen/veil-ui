---
name: veil-ui
description: 按 Veil 05 设计稿出图、实现或审查 PC、Pad、手机应用界面。用于明确指定 Veil 或项目已采用 Veil 的范围，含 Forge Studio、ImageStudio、问雀、织章 NovelStudio 和巡燕 NodeTern。包含可复用的 HTML、React、Vue 与 Android Compose 组件、图标和示例。保留专业工具密度、半透明层级和深浅主题。与原有品牌并存时只处理指定范围。
---

# Veil UI · 设计 05.1 · 组件 1.0.0

先分清任务。只要设计稿时交付整屏、组件状态和尺寸，不改工程。用户要求实现时，改真实组件和主题。审查时按风险列出可复现偏差。以下路径相对本技能目录，业务文件相对目标仓库。

## 选对基准

1. 在工程任务中先读目标范围的项目规则、已有主题、真实入口和受影响组件。按 [工作场景指南](references/products.md) 选择相近示例，再在目标项目内定位实现。普通维护沿用该区域现有视觉规范。用户明确采用 Veil 的区域才进入迁移。保留项目既有安全、交互及测试约束，不静默修改全局策略。
2. 从下列命令选一条，使用技能脚本的实际路径运行。输出给出整屏和组件的深浅图、尺寸、图标编号及是否属于跨端推演。不要把项目工作目录切到别处后运行项目命令。
3. **实际打开**与本次任务最相关的整屏图和组件图，查看两个主题。原稿的功能和内容是示例。现有软件的命令、权限、真实数据结构和用户明确需求决定功能。新稿未覆盖的端型沿用邻近端工作流，重新排布并说明推演范围。

```text
python -X utf8 -B scripts/veil.py brief forge pc workspace
python -X utf8 -B scripts/veil.py brief image pad icon
python -X utf8 -B scripts/veil.py brief wenque phone field
python -X utf8 -B scripts/veil.py brief novel phone mobile
python -X utf8 -B scripts/veil.py brief node pad feedback
```

产品键为 `forge image wenque novel node`，宽度档为 `pc pad phone`。组件可选 `button field menu dialog icon workspace feedback input mobile surface`。其他应用按用户指定主题或最接近的交互类型推演，注明配色选择。无 Python 时用 [画板目录](references/boards.json)、[图标目录](references/icons.json) 和 [组件目录](references/parts.json) 直接定位。

## 使用真实组件

实现时先看 [28 个组件与各端接入](references/components.md) 和对应的 `assets/examples/`。先确认宿主运行环境、已装版本及项目共用组件。优先复用已有的 Veil 实现。初次接入时从 `assets/packages/`、`assets/web/dist/` 或 `assets/android/` 选择一种匹配的方式，避免同一项目装入多套版本。只出设计稿时跳过安装与代码修改。

```text
python -X utf8 -B scripts/veil.py component
python -X utf8 -B scripts/veil.py component VeilSlider react --product forge
python -X utf8 -B scripts/veil.py component VeilSelect vue --product image --dark
python -X utf8 -B scripts/veil.py component VeilTextarea web --product wenque
python -X utf8 -B scripts/veil.py component VeilField android --product novel
python -X utf8 -B scripts/veil.py component VeilProgress android --product node --dark
```

组件示例输出中，`web` 为 HTML，`android` 为 Compose。把示例状态和回调换成项目已有的命令、资源 ID、表单与错误处理。控件类型、图标编号或状态不匹配时回查设计稿与命令语义，保留专业编辑器现有的精度、快捷键、输入法处理、虚拟列表和撤销记录。缺少现成组件时在工程共用层扩展并说明覆盖范围。

## 形成可维护的界面

- 依照 [组件规范](references/design.md) 和 [设计参数](assets/tokens.json)。先列出原界面可见的操作、数据行、快捷键、工作区和状态，再映射到项目共用组件。迁移同一类控件时复用已接入的实现。不要在各页复制主题常量。
- 保留内容面积和清晰度，只让界面层背后出现雾化。不得用参考图或组件 SVG 代替可操作 UI。不要把视觉规范套到游戏内容、图片像素或用户文稿上。
- [独立主题适配](references/adapters.md) 用于既有组件只接主题的场景。图标按语义查询，沿用命令 ID 与无障碍名称。`scripts/veil.py icon 挤出面` 返回 F29，`scripts/veil.py icon F29 --out extrude.svg` 导出随文字色变化的独立图标。`scripts/veil.py part ButtonsDark04` 定位主按钮键盘焦点稿。
- 涉及功能密度时按 [验收表](references/review.md) 在相同场景、缩放、窗口下对照。保持现有可操作功能与可见入口。用户要求的结构变更单独记录。对照后修复偏差，给出截图、验证结果、例外和未验证项。只出设计稿时标明模拟状态。

`python -X utf8 -B scripts/veil.py check` 校验交接包内部一致性。软件是否正确落地需另看实际渲染与交互。
