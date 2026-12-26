# Veil 组件速查 · 1.0.0

先核对宿主已有的组件入口。已经接入 Veil 时直接复用。首次接入时，选择与现有运行环境匹配的发行件，把依赖放进项目维护的依赖目录。不要让应用在运行时读取 Agent 的个人目录。

## 按端选用

| 入口 | 用法 |
| --- | --- |
| 浏览器 | 在页面引入 `dist/veil.css` 和 `dist/veil.global.js`。全局对象 `VeilUI` 暴露 `tags`、`theme`、`catalog`、`icon` |
| React 19 | 导入 `@veil-kit/ui/style.css` 和 `@veil-kit/ui/react` 中的具名组件。用 `onVeilChange`、`onVeilConfirm`、`onVeilClose` 接事件，用 `ref` 访问自定义元素 |
| Vue 3.5 | 导入相同样式和 `@veil-kit/ui/vue` 中的具名组件。双向绑定值使用 `v-model`，复选框和开关返回布尔值。用 `@veil-action`、`@veil-close` 等接事件 |
| Android | `import veil.ui.*` 后在 `VeilTheme(product, dark, widthDp, solid)` 下组合。值和状态由宿主管理。Kotlin 参数用函数定义或对应片段核对 |

Web 主题在共同祖先上配置 `data-veil="image" data-v-theme="dark"`。可选产品键为 `forge image wenque novel node`。可选 `data-v-size="phone"`、`"pad"`、`"pc"`，省略时自适应。传 `data-v-solid` 使用实色面板。不要全局覆盖图片、游戏场景、编辑区内容或第三方网页。Compose 在高频背景上可用 `solid = true`，原生表面使用渐变、描边和半透明填充。保留系统字号与触控空间。

## 28 个组件

第一列是 React、Vue 和 Compose 共用的名称。下表第三列以 Web 属性为主，列出了需要单独处理的原生差异。脚本 `scripts/veil.py component` 可查询完整的单个调用片段。片段内的状态变量、业务回调、文字和示例数据由宿主提供。

| 组件 | HTML 标签 | 关键参数和使用细节 |
| --- | --- | --- |
| VeilSurface | `veil-surface` | `kind` 可选 body、dock、tool、sheet，Compose 中参数为 `layer`。仅对面板分层 |
| VeilIcon | `veil-icon` | `icon` 传稳定编号，`size` 控制尺寸。装饰图标省略名称，有独立语义时传 `label` |
| VeilButton | `veil-button` | `kind` 为 primary、neutral、tint、text、danger 或 ghost。支持 `icon`、`loading`、`success`、`disabled`、`type="submit"` |
| VeilIconButton | `veil-icon-button` | 图标和 `label` 同时给出。可用 `toggle` 与 `selected`，切换时读取 `detail.selected` |
| VeilField | `veil-field` | `value`、`label`、`hint`、`error`、`required`、`clearable`、`readonly`、`max-length`。错误说明优先于提示 |
| VeilTextarea | `veil-textarea` | 多行说明或草稿，`rows` 设置行数。回车换行 |
| VeilSearch | `veil-search` | 监听 `veil-change` 或回车的 `veil-submit`，Escape 清空可编辑的搜索词 |
| VeilCheck | `veil-check` | `checked` 布尔值。Web 可用 `indeterminate` 表达部分选中 |
| VeilSwitch | `veil-switch` | 独立的二元设置，例如同步缩放。状态从 `detail.checked` 读取 |
| VeilRadioGroup | `veil-radio-group` | 互斥选项数组 `options`，已选键 `value` |
| VeilSlider | `veil-slider` | `min`、`max`、`step`、`unit`，数值读 `detail.number`。Compose 用 Float 与范围 |
| VeilStepper | `veil-stepper` | 数字输入和加减按钮。Compose 使用整数范围与正步长 |
| VeilSelect | `veil-select` | `label`、`options`、`value`、`placeholder`。选值更新字段，窄屏使用底部选择层 |
| VeilMenu | `veil-menu` | 使用命令编号，监听 `veil-action`。由宿主绑定对应快捷键 |
| VeilToolbar | `veil-toolbar` | 常驻工具用 `value`。瞬时命令用 `commands` 和 `veil-action`。`show-labels` 显示工具名称 |
| VeilSegmented | `veil-segmented` | 少量互斥模式。将独立设置放到开关 |
| VeilTabs | `veil-tabs` | 当前标签键 `value`，切换内容、关联面板和保留工作状态由宿主负责 |
| VeilDisclosure | `veil-disclosure` | `open` 和 `detail.open`，子内容放在标签内。Compose 参数为 `expanded` |
| VeilTree | `veil-tree` | `options` 中嵌套 `children`。`expanded` 用编号数组，`value` 表示选择。Compose 展开键使用 Set |
| VeilTable | `veil-table` | `columns` 和 `rows`。列用 `key`、`label`、`sortable`、`align`。Web 对本地显示文本排序，Compose 排序交给宿主 |
| VeilDialog | `veil-dialog` | `heading`、`message`、`confirm`、`cancel`、`open`。危险操作用 `kind="danger"`。加载期间可取消 |
| VeilSheet | `veil-sheet` | Web 与弹窗共享事件。Compose 用 `onDismiss` 和内容插槽，自行放置底部操作 |
| VeilNotice | `veil-notice` | `message` 与 `kind`。Web 可传 `closable`，关闭后监听 `veil-close` 同步宿主状态 |
| VeilToast | `veil-toast` | Web 调用 `show(message, kind, 2400)` 自动关闭。直接绑定 `open` 时由宿主管理计时。Compose 在宿主的叠放容器内显示 |
| VeilProgress | `veil-progress` | Web 默认 0 至 100，未知进度传 `indeterminate`。Compose 传 0f 至 1f，未知用 null |
| VeilBadge | `veil-badge` | `label` 与 `kind`，用文字说明状态 |
| VeilEmpty | `veil-empty` | `label`、`description`、`icon`，需要处理时放入下一步操作 |
| VeilTooltip | `veil-tooltip` | `label` 解释内部目标。目标本身也要有可读名称与键盘入口 |

## 事件与数据

- 选项传 `{ value, label, icon?, disabled?, danger?, shortcut? }` 数组。编号使用唯一字符串。Compose 用 `VeilOption(id, label, icon, enabled)`，其中 `enabled` 的含义与 Web 的 `disabled` 相反。
- 普通按钮使用原生 `click`。字段变化读取 `event.detail.value`，数值字段按需读取 `detail.number`。复选、开关、可切换按钮和折叠区分别读取 `checked`、`checked`、`selected` 和 `open`。Vue 的 `v-model` 用于 value 型字段和 checked 型开关，弹窗用 `:open` 与 `@veil-close`。
- `veil-expand` 返回 `expanded` 和当前节点 `value`，`veil-sort` 返回 `key` 与 `ascending`。Web 树和表格会创建全部可见节点，不包含大数据虚拟化。高行数专业列表优先保留工程现有的虚拟化和数据排序。
- `veil-confirm` 默认关闭弹窗。异步提交时先调用 `event.preventDefault()` 再设置加载状态。成功后调用 `close('confirm')` 或更新受控状态，失败时保留草稿与重试。`veil-before-close` 可阻止用户关闭，`veil-close` 返回 `detail.result`。取消后忽略过期请求的返回值。
- 通知类 `kind` 使用 `info`、`success`、`warning`、`error`。Compose 使用 `VeilStatus`。Compose 主按钮类型为 `VeilKind.Primary`，标准次按钮为 `VeilKind.Secondary`。Web 按钮默认 neutral，涉及主次关系时显式指定。
- 图标使用 B001 至 B180、F01 至 F64、I01 至 I64。F29 是挤出面，I49 至 I51 是并排、叠加、分屏，I52 是同步缩放。根据标签和命令选择编号。图标文件名可能在不同组中重名。

## 项目落地检查

只处理指定范围。共用主题状态与业务命令，无需给新页面再建一套偏好。让 Agent 对照当前产品、窗口档位与两种主题的参考图，列出需要保留的工具、快捷键、文字行数和画布面积。对修改过的操作走通成功、取消、错误、重试、失焦、输入法与触控路径。缺少设备或构建环境时把尚未验证的项目写入交付说明。

## 技能自带文件

下列路径都相对技能根目录。运行 `python -X utf8 -B scripts/veil.py component` 列出所有组件。提供组件名和框架时返回对应示例。只传产品键不会改变组件语义或示例业务数据。查到的代码仍需接上所在页面的真实状态与回调。

- `assets/packages/veil-kit-ui-1.0.0.tgz` 为本地 npm 包，包含类型声明、React 和 Vue 适配器。比如将它放入项目 `vendor/` 后按项目的包管理方式安装 `./vendor/veil-kit-ui-1.0.0.tgz`。支持 npm 的项目可执行 `npm install ./vendor/veil-kit-ui-1.0.0.tgz`。使用客户端入口，避免在服务端加载 HTMLElement。
- `assets/web/dist/` 同时提供浏览器脚本与公共主题。普通网页或 WebView 可直接复制这两个文件。使用此版本时避免重复加载早期独立主题样式。`assets/examples/Wenque.html` 可本地预览。
- `assets/packages/veil-ui-1.0.0.aar` 可复制到 Android 应用模块的 libs 目录。使用 `implementation(files("libs/veil-ui-1.0.0.aar"))`，参考 `assets/android/dependencies.gradle.kts` 与宿主已有版本核对 Compose、Material 3、协程等依赖。裸 AAR 不自动引入依赖。或集成 `assets/android/` 的五个 Kotlin 源文件。两种方式选其一，保留 `veil.ui` 包名便于使用现成示例。
- `assets/examples/ForgeInspector.tsx`、`ImageReview.vue`、`Wenque.html` 和 `NativePanels.kt` 分别给出五个产品的局部实现。工作台里的模拟保存仅用于演示。
- `assets/tokens.json` 对应 05.1 设计基线。`scripts/build.py` 只检查或重建独立主题文件。修改设计令牌后，需在完整组件库中同步主题并重建 Web 包和 Android AAR，更新示例与校验清单。已安装的发行件不会自动随令牌变化。
