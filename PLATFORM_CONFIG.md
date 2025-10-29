# 平台配置文件说明

## 📄 配置文件位置

`public/plateform.json`

---

## 📋 配置项说明

### 基础信息

| 配置项 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `Version` | String | "1.0.0" | 平台版本号 |
| `Title` | String | "vcool管理系统" | 系统标题（显示在 Logo 旁） |
| `Description` | String | - | 配置文件描述 |

### 布局设置

| 配置项 | 类型 | 默认值 | 可选值 | 说明 |
|--------|------|--------|--------|------|
| `Layout` | String | "vertical" | vertical / horizontal / mix | 布局模式 |
| `FixedHeader` | Boolean | true | true / false | 是否固定头部 |
| `HiddenSideBar` | Boolean | false | true / false | 是否隐藏侧边栏 |
| `SidebarStatus` | Boolean | true | true / false | 侧边栏展开状态 |
| `ShowLogo` | Boolean | true | true / false | 是否显示 Logo |
| `ShowBreadcrumb` | Boolean | true | true / false | 是否显示面包屑 |

### 标签页设置

| 配置项 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `HideTabs` | Boolean | false | 是否隐藏标签页栏 |
| `MultiTagsCache` | Boolean | false | 是否缓存标签页内容 |
| `KeepAlive` | Boolean | true | 是否启用页面 KeepAlive |

### 主题设置

| 配置项 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `Theme` | String | "light" | 主题模式 |
| `DarkMode` | Boolean | false | 是否启用暗黑模式 |
| `EpThemeColor` | String | "#409EFF" | Element Plus 主题色 |

### 视觉效果

| 配置项 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `Grey` | Boolean | false | 灰色模式（用于哀悼日等） |
| `Weak` | Boolean | false | 色弱模式（辅助功能） |

### 其他设置

| 配置项 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `Locale` | String | "zh" | 语言设置 |
| `ShowModel` | String | "card" | 显示模式 |

---

## 🎯 布局模式详解

### vertical - 左侧菜单（默认）
```
┌─────────┬──────────────────┐
│  Sidebar│      Header      │
│         ├──────────────────┤
│  Menu   │    Tabs View     │
│         ├──────────────────┤
│  Items  │                  │
│         │     Content      │
│         │                  │
└─────────┴──────────────────┘
```

### horizontal - 顶部菜单
```
┌──────────────────────────────┐
│          Header              │
├──────────────────────────────┤
│          Menu Items          │
├──────────────────────────────┤
│          Tabs View           │
├──────────────────────────────┤
│                              │
│          Content             │
│                              │
└──────────────────────────────┘
```

### mix - 混合模式
```
┌──────────────────────────────┐
│      Header + Top Menu       │
├─────────┬────────────────────┤
│ SubMenu │    Tabs View       │
│         ├────────────────────┤
│  Items  │                    │
│         │     Content        │
│         │                    │
└─────────┴────────────────────┘
```

---

## 🎨 主题色预设

| 颜色名 | HEX 值 | 适用场景 |
|--------|--------|---------|
| Element Plus Blue | #409EFF | 默认主题 |
| Purple | #722ED1 | 科技感 |
| Green | #52C41A | 环保、健康 |
| Orange | #FA8C16 | 活力、创新 |
| Red | #F5222D | 紧急、重要 |
| Pink | #EB2F96 | 时尚、温馨 |
| Cyan | #13C2C2 | 清新、科技 |
| Blue | #1890FF | 专业、稳重 |

---

## 🔧 配置文件示例

### 默认配置（开发环境）
```json
{
  "Version": "1.0.0",
  "Title": "vcool管理系统",
  "Layout": "vertical",
  "EpThemeColor": "#409EFF",
  "ShowLogo": true,
  "ShowBreadcrumb": true,
  "HideTabs": false,
  "KeepAlive": true
}
```

### 简约配置
```json
{
  "Title": "简约后台",
  "ShowLogo": false,
  "ShowBreadcrumb": false,
  "HideTabs": true,
  "EpThemeColor": "#000000"
}
```

### 哀悼模式配置
```json
{
  "Title": "系统",
  "Grey": true,
  "EpThemeColor": "#666666",
  "DarkMode": false
}
```

---

## 💡 最佳实践

### 1. 生产环境配置
- 通过 `plateform.json` 设置默认配置
- 用户可以在设置抽屉中个性化
- 用户配置保存到 localStorage

### 2. 多租户配置
```javascript
// 根据租户 ID 加载不同的配置
const loadTenantConfig = async (tenantId) => {
  const response = await fetch(`/config/${tenantId}.json`);
  const config = await response.json();
  appStore.updateSettings(config);
};
```

### 3. 配置迁移
```javascript
// 版本升级时迁移旧配置
const migrateSettings = (oldSettings) => {
  return {
    ...defaultSettings,
    ...oldSettings,
    Version: '2.0.0'  // 更新版本号
  };
};
```

---

## 🐛 常见问题

### Q1: 配置不生效？
**原因**: localStorage 中的配置优先级更高

**解决**:
```javascript
// 清除本地配置
localStorage.removeItem('app-settings');
// 刷新页面
```

### Q2: 刷新后配置丢失？
**原因**: localStorage 被清除或被禁用

**解决**:
1. 检查浏览器是否允许 localStorage
2. 检查是否在隐私模式
3. 检查 localStorage 容量限制

### Q3: 主题色不生效？
**原因**: CSS 变量没有应用

**解决**:
```javascript
// 手动设置 CSS 变量
document.documentElement.style.setProperty('--el-color-primary', '#409EFF');
```

---

## 🎓 开发指南

### 监听配置变化
```javascript
import { useAppStore } from '@/store/app';
import { watch } from 'vue';

const appStore = useAppStore();

watch(() => appStore.settings.Layout, (newLayout) => {
  console.log('布局已切换:', newLayout);
  // 执行布局切换逻辑
});
```

### 读取配置
```javascript
const appStore = useAppStore();

// 读取单个配置
const themeColor = appStore.settings.EpThemeColor;

// 读取多个配置
const { Layout, ShowLogo, HideTabs } = appStore.settings;
```

### 修改配置
```javascript
// 修改单个配置
appStore.updateSetting('EpThemeColor', '#722ED1');

// 批量修改
appStore.updateSettings({
  Layout: 'horizontal',
  EpThemeColor: '#52C41A'
});
```

---

## 🚀 未来扩展

### 可以添加的功能
- 🌈 自定义主题色选择器
- 📐 自定义布局尺寸
- 🎨 更多视觉效果（模糊、透明度等）
- 💾 配置导入/导出
- 🔄 配置同步到服务器
- 👥 团队配置共享

---

## ✅ 总结

- ✅ 灵活的配置系统
- ✅ 用户友好的设置界面
- ✅ 自动持久化
- ✅ 易于扩展
- ✅ 完善的文档

**通过 `plateform.json` 和设置抽屉，轻松定制您的管理系统！** 🎉

