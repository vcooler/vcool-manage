# 系统设置功能说明

## 🎯 功能概述

在用户头像旁边添加了设置图标 ⚙️，点击后从右侧弹出设置抽屉，可以配置系统的各种显示选项。

---

## ✨ 支持的配置项

### 1. 布局模式
- **左侧菜单** (`vertical`) - 经典的左侧菜单布局
- **顶部菜单** (`horizontal`) - 顶部横向菜单布局
- **混合模式** (`mix`) - 顶部主菜单 + 左侧子菜单

### 2. 主题色
8 种预设主题色：
- Element Plus Blue (#409EFF)
- Purple (#722ED1)
- Green (#52C41A)
- Orange (#FA8C16)
- Red (#F5222D)
- Pink (#EB2F96)
- Cyan (#13C2C2)
- Blue (#1890FF)

### 3. 界面设置
- ✅ **固定头部** - 头部固定在顶部
- ✅ **显示 Logo** - 显示/隐藏侧边栏 Logo
- ✅ **显示面包屑** - 显示/隐藏导航面包屑
- ✅ **显示标签页** - 显示/隐藏页签栏
- ✅ **标签页缓存** - 是否缓存已打开的页签
- ✅ **页面 KeepAlive** - 是否缓存页面组件

### 4. 主题模式
- 🌙 **暗黑模式** - 深色主题
- ⚫️ **灰色模式** - 灰度滤镜（用于哀悼日等）
- 🎨 **色弱模式** - 辅助色弱用户

---

## 📂 相关文件

### 新建文件
1. **`src/components/SettingsDrawer.vue`** - 设置抽屉组件
2. **`src/router/utils/helpers.js`** - 路由工具函数（pathToName）

### 修改文件
3. **`src/store/app.js`** - 应用状态管理（支持所有配置）
4. **`src/layouts/Header.vue`** - 添加设置图标
5. **`src/layouts/BasicLayout.vue`** - 支持配置项的动态显示
6. **`src/App.vue`** - 应用主题色和视觉效果
7. **`public/plateform.json`** - 平台默认配置

---

## 🔧 配置说明

### plateform.json 配置项

| 配置项 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `Version` | String | "1.0.0" | 版本号 |
| `Title` | String | "vcool管理系统" | 系统标题 |
| `FixedHeader` | Boolean | true | 是否固定头部 |
| `HiddenSideBar` | Boolean | false | 是否隐藏侧边栏 |
| `MultiTagsCache` | Boolean | false | 是否缓存标签页 |
| `KeepAlive` | Boolean | true | 是否启用页面缓存 |
| `Locale` | String | "zh" | 语言设置 |
| `Layout` | String | "vertical" | 布局模式 |
| `Theme` | String | "light" | 主题 |
| `DarkMode` | Boolean | false | 暗黑模式 |
| `Grey` | Boolean | false | 灰色模式 |
| `Weak` | Boolean | false | 色弱模式 |
| `HideTabs` | Boolean | false | 隐藏标签页 |
| `SidebarStatus` | Boolean | true | 侧边栏展开状态 |
| `EpThemeColor` | String | "#409EFF" | 主题色 |
| `ShowLogo` | Boolean | true | 显示 Logo |
| `ShowBreadcrumb` | Boolean | true | 显示面包屑 |
| `ShowModel` | String | "card" | 显示模式 |

---

## 🎨 使用示例

### 1. 打开设置
点击头部右侧的设置图标 ⚙️

### 2. 选择布局模式
点击布局预览图，切换不同的布局模式

### 3. 修改主题色
点击色块，切换系统主题色

### 4. 调整界面设置
通过开关控制各个界面元素的显示

### 5. 切换主题模式
开启暗黑/灰色/色弱模式

### 6. 保存设置
点击"保存设置"按钮（自动保存到 localStorage）

### 7. 恢复默认
点击"恢复默认"按钮，重置所有配置

---

## 💾 数据持久化

### localStorage
所有配置会自动保存到浏览器的 localStorage 中：
- **Key**: `app-settings`
- **格式**: JSON
- **生命周期**: 永久（除非手动清除）

### 加载顺序
1. 首次访问：从 `plateform.json` 加载默认配置
2. 再次访问：从 `localStorage` 加载用户配置
3. 用户修改：实时保存到 `localStorage`

---

## 🔍 技术实现

### 1. app.js Store
```javascript
const settings = ref(loadSettings());

// 监听配置变化，自动保存
watch(settings, (newSettings) => {
  localStorage.setItem('app-settings', JSON.stringify(newSettings));
}, { deep: true });
```

### 2. App.vue 应用样式
```javascript
// 动态应用主题色
const appStyles = computed(() => ({
  '--el-color-primary': appStore.settings.EpThemeColor,
}));

// 应用视觉效果类名
const appClasses = computed(() => ({
  'dark-mode': appStore.settings.DarkMode,
  'grey-mode': appStore.settings.Grey,
  'weak-mode': appStore.settings.Weak,
}));
```

### 3. BasicLayout.vue 条件渲染
```vue
<!-- 根据配置显示/隐藏 -->
<el-aside v-if="!appStore.settings.HiddenSideBar" />
<div v-if="appStore.settings.ShowLogo" class="logo" />
<TabsView v-if="!appStore.settings.HideTabs" />
<keep-alive v-if="appStore.settings.KeepAlive" />
```

---

## 🎨 视觉效果

### 灰色模式
```css
.grey-mode {
  filter: grayscale(100%);
}
```

### 色弱模式
```css
.weak-mode {
  filter: invert(80%);
}
```

### 暗黑模式
```css
.dark-mode {
  background: #1a1a1a;
  color: #e5eaf3;
}
```

---

## 🚀 扩展功能

### 添加新的配置项

#### 1. 在 plateform.json 中添加配置
```json
{
  "NewFeature": true
}
```

#### 2. 在 app.js 的 defaultSettings 中添加
```javascript
const defaultSettings = {
  // ...existing settings
  NewFeature: true,
};
```

#### 3. 在 SettingsDrawer.vue 中添加 UI
```vue
<div class="setting-item">
  <span>新功能</span>
  <el-switch 
    v-model="appStore.settings.NewFeature"
    @change="updateSetting('NewFeature', $event)"
  />
</div>
```

#### 4. 在对应组件中使用
```vue
<div v-if="appStore.settings.NewFeature">
  新功能内容
</div>
```

---

## 📝 配置优先级

1. **用户设置** (localStorage) - 最高优先级
2. **平台配置** (plateform.json) - 中等优先级
3. **代码默认值** (defaultSettings) - 最低优先级

---

## 🧪 测试步骤

### 1. 测试设置保存
1. 点击设置图标打开抽屉
2. 修改主题色
3. 刷新页面
4. 确认主题色保持不变 ✅

### 2. 测试布局切换
1. 切换到"顶部菜单"布局
2. 查看菜单是否移到顶部
3. 切换回"左侧菜单"
4. 确认恢复正常 ✅

### 3. 测试界面开关
1. 关闭"显示面包屑"
2. 确认面包屑消失 ✅
3. 关闭"显示标签页"
4. 确认页签栏消失 ✅

### 4. 测试主题模式
1. 开启"暗黑模式"
2. 确认界面变暗 ✅
3. 开启"灰色模式"
4. 确认界面变灰 ✅

### 5. 测试恢复默认
1. 修改多个配置
2. 点击"恢复默认"
3. 确认所有配置恢复 ✅

---

## ⚠️ 注意事项

1. **布局模式切换**
   - 目前 `horizontal` 和 `mix` 模式需要额外的布局组件支持
   - 当前版本仅完整支持 `vertical` 模式
   - 后续可以扩展其他布局

2. **暗黑模式**
   - 需要组件样式支持暗黑模式的适配
   - 建议在组件中添加 `.dark` 选择器的样式

3. **性能考虑**
   - 配置变化会触发组件重新渲染
   - 建议谨慎使用灰色和色弱滤镜（影响性能）

4. **兼容性**
   - localStorage 在隐私模式下可能不可用
   - 建议添加降级处理

---

## 📚 相关文档

- [App Store 文档](../src/store/app.js)
- [设置抽屉组件](../src/components/SettingsDrawer.vue)
- [平台配置文件](../public/plateform.json)

---

## 🎉 总结

- ✅ 完整的系统设置功能
- ✅ 8 种预设主题色
- ✅ 3 种布局模式（可扩展）
- ✅ 多种界面开关
- ✅ 自动保存到 localStorage
- ✅ 支持恢复默认配置
- ✅ 优雅的设置抽屉界面

**现在您可以自由定制系统的外观和行为了！** 🎊

