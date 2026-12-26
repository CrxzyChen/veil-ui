# 交付前的对照检查

每次只验证本次变更和直接受影响的工作流。用真实运行的界面和固定测试数据。没有运行条件时列出缺失验证。设计任务只交付视觉稿，明确哪些状态为示意。

## 1. 固定基准

- 改前记录同一场景、窗口、缩放、面板宽度、展开状态、主题、可见命令名、可见行数与工作区边界。在同样设置下截改后图。设计参考用来核对目标样式，旧版截图用来核对功能与密度。
- 以 PC 1600×1000、Pad 1194×834、手机 412×892 为参照，覆盖本次支持的端型。另查较窄窗口、长中文、大字体、弹出键盘。涉及可变窗口时检查 767/768、1279/1280 附近和 125% / 150% 缩放。
- 桌面看关键入口有无被挤入菜单、同屏参数或信息行是否减少、主视图区是否明显缩小。触控端看热区是否重叠、是否避开安全区、收起面板后能否恢复操作。按用户要求有意调整的部分单独说明。

## 2. 试一个真实的完整流程

- Forge 从选中对象到编辑、提交、撤销、恢复，再切换主题。ImageStudio 用同一素材切换比较模式、缩放并取消，核对原图和坐标未受主题影响。
- 问雀试输入法、发送中、停止与重试。织章试长文、选区和返回草稿。巡燕用模拟数据试过期、离线、告警与恢复。
- 核对悬停、按下、键盘焦点、选中加焦点、禁用、等待、失败。模态打开后不能操作背景，取消后焦点归还触发器。检查明暗两端真实背景上文字对比、遮罩叠加、减少透明度和减少动态效果。

## 3. 在 Web 项目使用可选检测器

[scripts/audit.js](../scripts/audit.js) 可在现有 Playwright 测试中作为表达式使用。下面是迁移检查器的接线例子，选择器替换为项目已有且稳定的标识。前后截图要用同一窗口、数据和选择器。只把预计可见的目标列入 targets。对已有产品无需为了检查改动 DOM。

```js
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
const measure = await readFile('.agents/skills/veil-ui/scripts/audit.js', 'utf8')
const opts = {
  scope: 'body',
  targets: { save: '[data-command="save"]' },
  regions: { inspector: '[data-region="inspector"]' },
  rows: { properties: '[data-property-row]' }
}
const before = await page.evaluate(measure, opts)
// 由测试夹具切换至新主题，等待布局稳定并保留同一个窗口和场景。
const after = await page.evaluate(measure, { ...opts, before })
assert.deepEqual(after.issues, [])
```

若另查生成的主题变量，scope 选择应用主题根，提供 `product: 'image'`、`theme: 'dark'`、`strictTokens: true`、`expected: {'--v-ink':'#F5F8FF'}` 等选项。触屏传入 `touch: true`。可见行数量按与滚动区域有交集的行计数。命中测试使用控件中心。检测器不读取正文，不能证明界面视觉一致、无障碍完整或实际命令可执行。原生界面在项目的 Compose UI 测试或设备上做等价检查。

## 4. 简短交接

报告改动范围和实际引用的设计稿、对应组件与图标，附同场景深浅色截图。列出同屏功能数量变化、关键流程结果、主动偏差和不能验证的项目。发现未授权的功能丢失、错误主题、关键控件被遮挡或画布被染色时先修复再复核。
