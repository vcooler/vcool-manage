# VEditorInline - Vue 3 内联富文本编辑器

一个基于 Vue 3 和 TinyMCE 的内联富文本编辑器组件，支持直接在页面中编辑内容，提供可调整大小、智能滚动和TinyMCE原生状态栏等特色功能。

## ✨ 特性

- 🎯 **内联编辑** - 直接在页面中编辑内容，无需弹窗
- 📊 **原生状态栏** - 使用TinyMCE原生的状态栏和字数统计
- ⌨️ **智能滚动** - 自动滚动到光标位置，提升编辑体验
- 📏 **可调整大小** - 类似textarea的拖拽调整高度功能
- 🎨 **现代化UI** - 简洁美观的界面设计
- 📱 **响应式** - 适配各种屏幕尺寸
- 🔧 **高度可配置** - 支持自定义工具栏和插件
- 🌐 **中文支持** - 完整的中文界面

## 📦 安装依赖

```bash
npm install vue@^3.5.18 tinymce@^7.9.0
```

## 🚀 基础使用

```vue
<template>
  <VEditorInline 
    v-model="content"
    :height="'400px'"
    :placeholder="'请输入内容...'"
    :resizable="true"
    @change="handleChange"
    @ready="handleReady"
    @resize="handleResize"
  />
</template>

<script setup>
import { ref } from 'vue'
import VEditorInline from './components/VEditorInline/index.vue'

const content = ref('<h2>欢迎使用内联编辑器</h2><p>开始编辑您的内容...</p>')

const handleChange = (newContent) => {
  console.log('内容已更新:', newContent)
}

const handleReady = (editor) => {
  console.log('编辑器已准备就绪:', editor)
}

const handleResize = (newHeight) => {
  console.log('编辑器高度调整为:', newHeight)
}
</script>
```

## 📋 Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `modelValue` | String | `""` | 编辑器内容（v-model） |
| `height` | String | `"auto"` | 编辑器高度 |
| `width` | String | `"100%"` | 编辑器宽度 |
| `readonly` | Boolean | `false` | 是否只读模式 |
| `placeholder` | String | `"请输入内容..."` | 占位符文本 |
| `plugins` | Array | `["lists", "link", "image", "table", "code", "fullscreen", "wordcount"]` | TinyMCE 插件列表 |
| `toolbar` | Array | 见下方 | 工具栏配置 |
| `resizable` | Boolean | `true` | 是否允许拖拽调整大小 |
| `showStatusBar` | Boolean | `true` | 是否显示TinyMCE原生状态栏 |

### 默认工具栏配置

```javascript
[
  "bold italic underline strikethrough | alignleft aligncenter alignright |",
  "bullist numlist | link image table | code fullscreen"
]
```

## 📤 Events

| 事件名 | 参数 | 描述 |
|--------|------|------|
| `update:modelValue` | `(content: string)` | 内容变化时触发 |
| `change` | `(content: string, event: Event)` | 内容变化时触发 |
| `init` | `(editor: Editor)` | 编辑器初始化时触发 |
| `ready` | `(editor: Editor)` | 编辑器准备就绪时触发 |
| `resize` | `(height: number)` | 编辑器大小调整时触发 |

## 🔧 暴露的方法

| 方法名 | 参数 | 返回值 | 描述 |
|--------|------|--------|------|
| `getContent` | - | `string` | 获取编辑器内容 |
| `setContent` | `(content: string)` | `void` | 设置编辑器内容 |
| `focus` | - | `void` | 聚焦到编辑器 |
| `editor` | - | `Editor` | TinyMCE 编辑器实例 |
| `isReady` | - | `boolean` | 编辑器是否准备就绪 |
| `editorId` | - | `string` | 编辑器唯一ID |

## 🎨 样式自定义

### CSS 变量

```css
.pai-editor-inline-wrapper {
  --editor-border-color: #d1d5db;
  --editor-border-radius: 6px;
  --editor-focus-color: #3b82f6;
  --editor-toolbar-bg: #ffffff;
  --editor-content-bg: #ffffff;
  --editor-text-color: #333333;
  --editor-placeholder-color: #9ca3af;
}
```

### 深度样式修改

```css
/* 修改工具栏样式 */
:deep(.tox-toolbar) {
  padding: 20px !important;
  background: #f8f9fa !important;
}

/* 修改编辑器内容样式 */
:deep(.mce-content-body) {
  font-family: 'Custom Font', sans-serif !important;
  font-size: 16px !important;
}

/* 修改TinyMCE原生状态栏样式 */
:deep(.tox-statusbar) {
  background: #f8f9fa !important;
  border-top: 1px solid #e0e0e0 !important;
}

/* 修改调整大小手柄样式 */
.resize-handle {
  background: linear-gradient(-45deg, transparent 0%, transparent 30%, #your-color 30%, #your-color 40%, transparent 40%, transparent 70%, #your-color 70%, #your-color 80%, transparent 80%);
}
```

## 🔧 高级配置

### 自定义插件和工具栏

```vue
<template>
  <VEditorInline 
    v-model="content"
    :plugins="customPlugins"
    :toolbar="customToolbar"
    :height="'500px'"
  />
</template>

<script setup>
const customPlugins = [
  'lists', 'link', 'image', 'table', 'code', 
  'fullscreen', 'emoticons', 'media', 'wordcount'
]

const customToolbar = [
  "undo redo | bold italic underline | fontsize fontfamily",
  "alignleft aligncenter alignright | bullist numlist | link image | code"
]
</script>
```

### 响应式高度调整

```vue
<template>
  <VEditorInline 
    v-model="content"
    :height="dynamicHeight"
    :resizable="true"
    @resize="handleResize"
    @ready="handleReady"
  />
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const content = ref('')
const editorHeight = ref(400)

const dynamicHeight = computed(() => {
  return `${editorHeight.value}px`
})

const handleResize = (newHeight) => {
  editorHeight.value = newHeight
  console.log('编辑器高度调整为:', newHeight)
}

const handleReady = (editor) => {
  console.log('编辑器已准备就绪')
}
</script>
```

## 🎯 特殊功能

### 1. 可调整大小功能

组件支持类似 textarea 的拖拽调整大小功能：

- **拖拽手柄** - 右下角显示调整大小手柄
- **实时调整** - 拖拽时实时更新编辑器高度
- **最小高度** - 限制最小高度为200px
- **事件回调** - 提供 `resize` 事件监听高度变化

```vue
<template>
  <VEditorInline 
    v-model="content"
    :resizable="true"
    @resize="handleResize"
  />
</template>

<script setup>
const handleResize = (newHeight) => {
  console.log('新高度:', newHeight)
  // 可以保存到本地存储或发送到服务器
  localStorage.setItem('editorHeight', newHeight.toString())
}
</script>
```

### 2. TinyMCE原生状态栏

使用TinyMCE官方的状态栏功能：

- **字数统计** - 自动统计中文字符和英文单词
- **路径显示** - 显示当前光标所在的HTML路径
- **原生集成** - 完全使用TinyMCE原生功能，更稳定

```vue
<template>
  <VEditorInline 
    v-model="content"
    :show-status-bar="true"
    :plugins="['wordcount']"
  />
</template>
```

### 3. 智能滚动

编辑器会自动滚动到光标位置，提升编辑体验：
- 光标接近底部时自动向下滚动
- 光标接近顶部时自动向上滚动
- 支持键盘导航（方向键、回车键等）

## 🐛 故障排除

### 常见问题

1. **TinyMCE 加载失败**
   ```javascript
   // 确保 TinyMCE 文件路径正确
   base_url: "/tinymce/js/tinymce/"
   ```

2. **工具栏不显示**
   - 检查容器元素是否存在
   - 确认 TinyMCE 初始化完成

3. **调整大小功能不工作**
   - 确保 `resizable` 属性设置为 `true`
   - 检查CSS样式是否被覆盖

4. **状态栏不显示**
   - 确保 `showStatusBar` 设置为 `true`
   - 检查是否包含 `wordcount` 插件

5. **样式问题**
   - 使用 `:deep()` 修改内部样式
   - 检查 CSS 作用域设置

### 调试模式

```javascript
// 在组件中启用调试
const config = {
  // ... 其他配置
  debug: true,
  log_level: 'debug'
}
```

## 📝 使用示例

### 基础编辑器

```vue
<template>
  <div class="editor-demo">
    <h3>基础内联编辑器</h3>
    <VEditorInline 
      v-model="basicContent"
      :height="'300px'"
      :resizable="true"
      placeholder="请输入内容..."
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import VEditorInline from './VEditorInline/index.vue'

const basicContent = ref('<p>这是一个基础的内联编辑器示例。</p>')
</script>
```

### 只读模式

```vue
<template>
  <VEditorInline 
    v-model="readonlyContent"
    :readonly="true"
    :height="'200px'"
    :resizable="false"
  />
</template>

<script setup>
const readonlyContent = ref('<h3>只读内容</h3><p>这段内容无法编辑。</p>')
</script>
```

### 全功能示例

```vue
<template>
  <div class="full-featured-editor">
    <h2>全功能内联编辑器</h2>
    <VEditorInline 
      v-model="fullContent"
      :height="editorHeight + 'px'"
      :width="'100%'"
      :resizable="true"
      :show-status-bar="true"
      :plugins="['lists', 'link', 'image', 'table', 'code', 'fullscreen', 'wordcount']"
      :toolbar="[
        'undo redo | bold italic underline strikethrough | alignleft aligncenter alignright',
        'bullist numlist | link image table | code fullscreen'
      ]"
      @change="handleContentChange"
      @ready="handleReady"
      @resize="handleResize"
    />
    
    <div class="editor-info">
      <p>当前高度: {{ editorHeight }}px</p>
      <p>内容长度: {{ fullContent.length }} 字符</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import VEditorInline from './VEditorInline/index.vue'

const fullContent = ref('<h2>全功能编辑器</h2><p>支持所有功能的编辑器示例。</p>')
const editorHeight = ref(400)

const handleContentChange = (content) => {
  console.log('内容已更新:', content)
}

const handleReady = (editor) => {
  console.log('编辑器已准备就绪:', editor)
}

const handleResize = (newHeight) => {
  editorHeight.value = newHeight
  console.log('编辑器高度调整为:', newHeight)
}
</script>

<style scoped>
.full-featured-editor {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.editor-info {
  margin-top: 10px;
  padding: 10px;
  background: #f8f9fa;
  border-radius: 4px;
  font-size: 14px;
  color: #666;
}
</style>
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**VEditorInline** - 让内联编辑更简单、更强大！
