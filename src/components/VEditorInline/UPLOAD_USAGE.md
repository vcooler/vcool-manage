# 富文本编辑器上传功能使用说明

## 功能概述

富文本编辑器现在支持三种媒体上传功能：
- **上传图片** - 支持 JPG、PNG、GIF 等图片格式
- **上传视频** - 支持 MP4、AVI、MOV 等视频格式
- **上传音频** - 支持 MP3、WAV、OGG 等音频格式

每个上传按钮点击后会打开一个弹窗，支持两种方式插入媒体：
1. 本地文件上传（拖拽或点击选择）
2. 直接输入媒体URL地址

## 使用方法

### 1. 在 toolbar 中添加上传按钮

修改编辑器的 `toolbar` 配置，添加自定义按钮：

```vue
<template>
  <VEditorInline
    v-model="content"
    :toolbar="customToolbar"
    @upload="handleUpload"
  />
</template>

<script setup>
import { ref } from 'vue';
import VEditorInline from '@/components/VEditorInline/index.vue';

const content = ref('');

// 在 toolbar 中添加上传按钮
const customToolbar = [
  'aiToggle | uploadImage uploadVideo uploadAudio | code undo redo | bold italic underline | alignleft aligncenter alignright | bullist numlist | link image table | fullscreen'
];
</script>
```

### 2. 处理上传事件

当用户选择文件后，组件会触发 `upload` 事件，你需要处理实际的文件上传逻辑：

```vue
<script setup>
import { ref } from 'vue';
import VEditorInline from '@/components/VEditorInline/index.vue';

const content = ref('');
const editorRef = ref(null);

// 处理上传
const handleUpload = async ({ file, url, type }) => {
  if (file) {
    // 如果用户选择了文件，需要上传到服务器
    try {
      // 1. 上传文件到服务器
      const uploadedUrl = await uploadFileToServer(file, type);
      
      // 2. 将上传后的URL插入到编辑器
      editorRef.value.insertMediaToEditor(uploadedUrl, type);
      
      console.log(`${type} 上传成功:`, uploadedUrl);
    } catch (error) {
      console.error('上传失败:', error);
      alert('上传失败，请重试');
    }
  } else if (url) {
    // 如果用户直接输入了URL，已经自动插入到编辑器中
    console.log(`直接使用URL: ${url}`);
  }
};

// 模拟文件上传到服务器
const uploadFileToServer = async (file, type) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', type);
  
  // 替换为你的实际上传接口
  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData
  });
  
  const result = await response.json();
  return result.url; // 返回上传后的URL
};
</script>

<template>
  <VEditorInline
    ref="editorRef"
    v-model="content"
    :toolbar="customToolbar"
    @upload="handleUpload"
  />
</template>
```

### 3. 完整示例

```vue
<template>
  <div class="editor-demo">
    <h2>富文本编辑器 - 上传功能演示</h2>
    
    <VEditorInline
      ref="editorRef"
      v-model="content"
      :toolbar="customToolbar"
      :height="'500px'"
      @upload="handleUpload"
    />
    
    <div class="preview">
      <h3>内容预览：</h3>
      <div v-html="content"></div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import VEditorInline from '@/components/VEditorInline/index.vue';

const content = ref('');
const editorRef = ref(null);

const customToolbar = [
  'aiToggle | uploadImage uploadVideo uploadAudio | code undo redo | bold italic underline | alignleft aligncenter alignright | bullist numlist | link table | fullscreen'
];

const handleUpload = async ({ file, url, type }) => {
  if (file) {
    try {
      // 显示上传进度
      console.log(`开始上传 ${type}:`, file.name);
      
      // 上传到服务器
      const uploadedUrl = await uploadFileToServer(file, type);
      
      // 插入到编辑器
      editorRef.value.insertMediaToEditor(uploadedUrl, type);
      
      console.log(`${type} 上传成功:`, uploadedUrl);
    } catch (error) {
      console.error('上传失败:', error);
      alert(`上传失败: ${error.message}`);
    }
  }
};

const uploadFileToServer = async (file, type) => {
  // 创建 FormData
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', type);
  
  // 模拟上传（实际应用中替换为真实的API）
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 模拟成功
      const mockUrl = URL.createObjectURL(file);
      resolve(mockUrl);
      
      // 如果要模拟失败：
      // reject(new Error('网络错误'));
    }, 1000);
  });
  
  /* 真实上传示例：
  try {
    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
      headers: {
        // 如果需要认证
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (!response.ok) {
      throw new Error('上传失败');
    }
    
    const result = await response.json();
    return result.url;
  } catch (error) {
    throw error;
  }
  */
};
</script>

<style scoped>
.editor-demo {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.preview {
  margin-top: 30px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background-color: #f9fafb;
}

.preview h3 {
  margin-top: 0;
  margin-bottom: 16px;
  font-size: 16px;
  font-weight: 600;
  color: #374151;
}
</style>
```

## API 说明

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| toolbar | Array | 见组件默认配置 | 工具栏配置，添加 `uploadImage`、`uploadVideo`、`uploadAudio` 来显示上传按钮 |

### Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| upload | `{ file, url, type }` | 用户选择文件或输入URL时触发 |

**upload 事件参数说明：**
- `file`: File对象，用户选择的文件（如果有）
- `url`: String，用户输入的URL地址（如果有）
- `type`: String，媒体类型 `'image'` \| `'video'` \| `'audio'`

### Methods

通过 `ref` 访问组件实例，可以调用以下方法：

```javascript
const editorRef = ref(null);

// 手动插入媒体到编辑器
editorRef.value.insertMediaToEditor(url, type);
```

**insertMediaToEditor 参数：**
- `url`: String，媒体文件的URL地址
- `type`: String，媒体类型 `'image'` \| `'video'` \| `'audio'`

## 按钮说明

### 上传图片 (uploadImage)
- **图标**: 📷 (TinyMCE内置图片图标)
- **功能**: 点击打开图片上传弹窗
- **支持格式**: JPG, PNG, GIF, SVG, WEBP等

### 上传视频 (uploadVideo)
- **图标**: 🎬 (TinyMCE内置embed图标)
- **功能**: 点击打开视频上传弹窗
- **支持格式**: MP4, AVI, MOV, WMV等

### 上传音频 (uploadAudio)
- **图标**: ♪ (音符符号)
- **功能**: 点击打开音频上传弹窗
- **支持格式**: MP3, WAV, OGG, AAC等

## 注意事项

1. **文件上传**：组件本身不处理文件上传到服务器的逻辑，你需要在 `@upload` 事件中实现文件上传功能
2. **URL方式**：如果用户直接输入URL，媒体会立即插入到编辑器，无需额外处理
3. **文件大小限制**：建议在上传前检查文件大小，避免上传过大的文件
4. **安全性**：确保上传的文件URL是可信的，避免XSS攻击
5. **错误处理**：务必在上传逻辑中添加错误处理和用户提示

## 服务端接口示例

后端上传接口参考（Node.js + Express + Multer）：

```javascript
const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();

// 配置文件存储
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const type = req.body.type || 'image';
    cb(null, `uploads/${type}s/`);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 限制50MB
  }
});

// 上传接口
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: '没有上传文件' });
  }
  
  const fileUrl = `/uploads/${req.body.type}s/${req.file.filename}`;
  
  res.json({
    success: true,
    url: fileUrl,
    filename: req.file.originalname,
    size: req.file.size,
    type: req.body.type
  });
});

app.listen(3000);
```
