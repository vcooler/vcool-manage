# 自定义插件开发指南

## 概述

所有自定义 TinyMCE 插件已经抽离到独立模块 `composables/useCustomPlugins.js` 中，方便统一管理和扩展。

## 文件结构

```
VEditorInline/
├── composables/
│   ├── useCustomPlugins.js    # 自定义插件管理（新增）
│   ├── useEditorCore.js
│   ├── useAiFeature.js
│   └── useResize.js
├── com/
│   ├── VUploadDialog.vue
│   └── VAiInlineOverlay.vue
└── index.vue                   # 主组件
```

## 现有插件

### 1. AI 切换按钮 (aiToggle)
- **功能**: 切换 AI 助手功能
- **图标**: 文本 "AI"
- **位置**: `registerAiToggleButton()`

### 2. 上传图片 (uploadImage)
- **功能**: 打开图片上传弹窗
- **图标**: TinyMCE 内置 `image` 图标
- **位置**: `registerUploadImageButton()`

### 3. 上传视频 (uploadVideo)
- **功能**: 打开视频上传弹窗
- **图标**: TinyMCE 内置 `embed` 图标
- **位置**: `registerUploadVideoButton()`

### 4. 上传音频 (uploadAudio)
- **功能**: 打开音频上传弹窗
- **图标**: 文本 "♪"
- **位置**: `registerUploadAudioButton()`

## 如何添加新插件

### 方法一：在 useCustomPlugins.js 中添加

#### 步骤 1: 创建插件注册函数

在 `useCustomPlugins.js` 中添加新的插件函数：

```javascript
/**
 * 注册自定义表情按钮（示例）
 */
export function registerEmojiButton(editor) {
  editor.ui.registry.addButton('customEmoji', {
    text: '😊',
    tooltip: '插入表情',
    onAction: () => {
      // 你的插件逻辑
      const emojis = ['😊', '😂', '❤️', '👍', '🎉'];
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];
      editor.insertContent(emoji);
    }
  });
}
```

#### 步骤 2: 在 registerAllCustomPlugins 中注册

```javascript
export function registerAllCustomPlugins(editor, context) {
  // ... 其他插件
  
  // 注册新插件
  registerEmojiButton(editor);
}
```

#### 步骤 3: 在 toolbar 中使用

在组件使用时添加到 toolbar：

```vue
<VEditorInline
  :toolbar="[
    'aiToggle | uploadImage uploadVideo uploadAudio | customEmoji | bold italic'
  ]"
/>
```

### 方法二：使用插件配置对象（推荐）

#### 步骤 1: 在 PLUGIN_CONFIG 中添加配置

```javascript
export const PLUGIN_CONFIG = {
  // ... 现有配置
  
  customEmoji: {
    name: 'customEmoji',
    displayName: '表情',
    enabled: true,  // 设置为 true 启用
    register: registerEmojiButton
  }
};
```

#### 步骤 2: 使用配置化注册

在主组件的 `setupEditor` 中，可以切换使用：

```javascript
// 方式 A: 注册所有插件（当前方式）
registerAllCustomPlugins(editor, context);

// 方式 B: 根据配置动态注册（推荐）
import { registerPluginsByConfig, PLUGIN_CONFIG } from './composables/useCustomPlugins';

// 可以自定义配置
const myConfig = {
  ...PLUGIN_CONFIG,
  customEmoji: { ...PLUGIN_CONFIG.customEmoji, enabled: true }
};

registerPluginsByConfig(editor, context, myConfig);
```

## 插件开发示例

### 示例 1: 简单按钮

```javascript
export function registerHighlightButton(editor) {
  editor.ui.registry.addButton('customHighlight', {
    icon: 'highlight-bg-color',
    tooltip: '高亮文本',
    onAction: () => {
      const selectedText = editor.selection.getContent({ format: 'text' });
      if (selectedText) {
        editor.insertContent(`<mark>${selectedText}</mark>`);
      }
    }
  });
}
```

### 示例 2: 带弹窗的按钮

```javascript
export function registerLinkButton(editor) {
  editor.ui.registry.addButton('customLink', {
    icon: 'link',
    tooltip: '插入链接',
    onAction: () => {
      editor.windowManager.open({
        title: '插入链接',
        body: {
          type: 'panel',
          items: [
            {
              type: 'input',
              name: 'url',
              label: 'URL'
            },
            {
              type: 'input',
              name: 'text',
              label: '链接文字'
            }
          ]
        },
        buttons: [
          {
            type: 'cancel',
            text: '取消'
          },
          {
            type: 'submit',
            text: '确定',
            primary: true
          }
        ],
        onSubmit: (api) => {
          const data = api.getData();
          editor.insertContent(`<a href="${data.url}">${data.text}</a>`);
          api.close();
        }
      });
    }
  });
}
```

### 示例 3: 切换按钮（带状态）

```javascript
export function registerDarkModeButton(editor, { darkMode }) {
  editor.ui.registry.addToggleButton('darkMode', {
    icon: 'brightness',
    tooltip: '暗黑模式',
    onAction: () => {
      darkMode.value = !darkMode.value;
      // 应用暗黑模式样式
      const body = editor.getBody();
      if (darkMode.value) {
        body.style.backgroundColor = '#1a1a1a';
        body.style.color = '#ffffff';
      } else {
        body.style.backgroundColor = '#ffffff';
        body.style.color = '#000000';
      }
    },
    onSetup: (api) => {
      api.setActive(!!darkMode.value);
      // 监听状态变化
      const stop = watch(() => darkMode.value, (val) => {
        api.setActive(!!val);
      });
      return () => stop();
    }
  });
}
```

### 示例 4: 下拉菜单按钮

```javascript
export function registerFontSizeButton(editor) {
  editor.ui.registry.addMenuButton('customFontSize', {
    icon: 'font-size',
    tooltip: '字体大小',
    fetch: (callback) => {
      const items = [
        {
          type: 'menuitem',
          text: '小',
          onAction: () => {
            editor.execCommand('fontSize', false, '12px');
          }
        },
        {
          type: 'menuitem',
          text: '中',
          onAction: () => {
            editor.execCommand('fontSize', false, '14px');
          }
        },
        {
          type: 'menuitem',
          text: '大',
          onAction: () => {
            editor.execCommand('fontSize', false, '18px');
          }
        }
      ];
      callback(items);
    }
  });
}
```

## 需要访问上下文的插件

如果插件需要访问组件的状态或方法，在注册时传入 context 对象：

```javascript
export function registerMyPlugin(editor, context) {
  // 可以访问：
  // - context.aiState
  // - context.emit
  // - context.openUploadDialog
  // - context.editorId
  // - 等等...
  
  editor.ui.registry.addButton('myButton', {
    text: 'My',
    onAction: () => {
      // 使用 context
      context.emit('customEvent', { data: 'something' });
    }
  });
}
```

在主组件中传入：

```javascript
registerAllCustomPlugins(editor, {
  // AI 相关
  aiState,
  emit,
  // ... 其他需要的状态和方法
  myCustomState,
  myCustomMethod,
});
```

## TinyMCE 按钮类型

### 1. addButton - 普通按钮
```javascript
editor.ui.registry.addButton('myButton', {
  text: '按钮',
  icon: 'icon-name',
  tooltip: '提示文字',
  onAction: () => { /* 点击逻辑 */ }
});
```

### 2. addToggleButton - 切换按钮
```javascript
editor.ui.registry.addToggleButton('myToggle', {
  text: '切换',
  icon: 'icon-name',
  tooltip: '提示文字',
  onAction: () => { /* 点击逻辑 */ },
  onSetup: (api) => {
    api.setActive(true); // 设置初始状态
    return () => {}; // 清理函数
  }
});
```

### 3. addMenuButton - 菜单按钮
```javascript
editor.ui.registry.addMenuButton('myMenu', {
  text: '菜单',
  icon: 'icon-name',
  tooltip: '提示文字',
  fetch: (callback) => {
    callback([
      { type: 'menuitem', text: '选项1', onAction: () => {} },
      { type: 'menuitem', text: '选项2', onAction: () => {} }
    ]);
  }
});
```

### 4. addSplitButton - 分割按钮
```javascript
editor.ui.registry.addSplitButton('mySplit', {
  text: '分割',
  icon: 'icon-name',
  tooltip: '提示文字',
  onAction: () => { /* 默认动作 */ },
  fetch: (callback) => {
    callback([
      { type: 'menuitem', text: '选项1', onAction: () => {} }
    ]);
  }
});
```

## 常用图标

TinyMCE 内置图标：
- `bold`, `italic`, `underline`
- `align-left`, `align-center`, `align-right`
- `image`, `video`, `embed`
- `link`, `unlink`
- `code-sample`, `quote`
- `table`, `list-num-default`, `list-bull-default`
- `fullscreen`, `preview`
- `undo`, `redo`
- `remove`, `cancel`, `checkmark`

## 最佳实践

1. **命名规范**: 使用 `custom` 前缀避免与内置插件冲突
2. **错误处理**: 在插件中添加 try-catch
3. **文档注释**: 为每个插件函数添加 JSDoc 注释
4. **配置化**: 使用 PLUGIN_CONFIG 管理插件的启用状态
5. **模块化**: 将复杂插件拆分成多个小函数
6. **性能优化**: 避免在插件中执行耗时操作

## 调试技巧

```javascript
// 查看所有已注册的按钮
editor.ui.registry._buttons;

// 查看编辑器配置
editor.settings;

// 查看当前内容
editor.getContent();

// 查看选中内容
editor.selection.getContent();
```

## 下一步

- ✅ 所有插件已模块化
- ✅ 支持配置化启用/禁用
- 📝 可以继续添加更多自定义插件
- 🎨 可以创建自定义主题和样式
