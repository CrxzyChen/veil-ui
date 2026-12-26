package veil.examples

import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import veil.ui.*

// 将保存、筛选和导航交回宿主。宿主传入当前可用窗口宽度和明暗偏好。
@Composable
fun ChapterPanel(chapterId: String, title: String, note: String, dark: Boolean, widthDp: Int,
                 onSave: (String, String) -> Unit) {
    var name by rememberSaveable(chapterId) { mutableStateOf(title) }
    var text by rememberSaveable(chapterId) { mutableStateOf(note) }
    var confirming by rememberSaveable(chapterId) { mutableStateOf(false) }
    VeilTheme("novel", dark, widthDp) {
        VeilSurface(Modifier.fillMaxWidth()) {
            VeilField(name, { name = it }, "章节标题", clearable = true,
                error = if (name.isBlank()) "请填写标题" else null)
            Spacer(Modifier.height(12.dp))
            VeilTextarea(text, { text = it }, "章节提要")
            Spacer(Modifier.height(16.dp))
            VeilButton("保存章节", { confirming = true }, Modifier.fillMaxWidth(),
                icon = "B068", enabled = name.isNotBlank() && (name != title || text != note))
        }
        if (confirming) VeilDialog("保存章节？", name, onConfirm = {
            confirming = false
            onSave(name.trim(), text)
        }, onDismiss = { confirming = false }, confirm = "保存")
    }
}

@Composable
fun NodePanel(dark: Boolean, widthDp: Int, online: Int, total: Int, refreshing: Boolean,
              onFilter: (String) -> Unit, onRefresh: () -> Unit) {
    val filters = listOf(VeilOption("all", "全部节点"), VeilOption("online", "在线"),
        VeilOption("offline", "离线"))
    var selection by rememberSaveable { mutableStateOf("all") }
    VeilTheme("node", dark, widthDp) {
        VeilSurface(Modifier.fillMaxWidth(), layer = "dock") {
            VeilSelect("连接状态", filters, selection, { selection = it; onFilter(it) })
            Spacer(Modifier.height(14.dp))
            when {
                refreshing -> VeilProgress("正在获取节点状态", null)
                total == 0 -> VeilEmpty("暂无节点", "添加节点后在这里查看状态", icon = "B163")
                else -> VeilProgress("在线 $online / $total", online.toFloat() / total)
            }
            Spacer(Modifier.height(14.dp))
            VeilButton("刷新", onRefresh, Modifier.fillMaxWidth(), loading = refreshing)
        }
    }
}
