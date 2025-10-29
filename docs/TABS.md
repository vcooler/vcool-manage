# 页签功能说明

## 功能概述

页签（Tabs）功能用于记录用户访问的所有页面，提供快速切换和管理访问历史的能力。

## 功能特性

### ✨ 核心功能

1. **自动记录访问页面** - 访问任何页面时自动添加到页签栏
2. **快速切换** - 点击页签即可快速切换到对应页面
3. **关闭页签** - 支持关闭单个页签（首页除外）
4. **右键菜单** - 提供更多页签操作选项

### 🎯 右键菜单功能

在页签上点击鼠标右键，可以使用以下功能：

- **刷新** - 重新加载当前页面
- **关闭** - 关闭当前页签
- **关闭其他** - 关闭除当前页签外的所有页签
- **关闭右侧** - 关闭当前页签右侧的所有页签
- **关闭所有** - 关闭所有可关闭的页签

### 🔒 首页特殊处理

仪表板（首页）页签具有特殊属性：
- 始终显示，不可关闭
- 重置后仍会保留

## 技术实现

### 1. Store 状态管理

使用 Pinia Store 管理页签状态：

```javascript
// src/store/tabs.js
import { defineStore } from 'pinia';

export const useTabsStore = defineStore('tabs', () => {
  const tabsList = ref([]);      // 页签列表
  const activeTab = ref('');     // 当前激活页签
  
  const addTab = (route) => {    // 添加页签
    // ...
  };
  
  const removeTab = (path) => {  // 删除页签
    // ...
  };
  
  // 更多方法...
});
```

### 2. 组件实现

页签组件位于 `src/layouts/TabsView.vue`：

```vue
<template>
  <div class="tabs-view">
    <el-scrollbar class="tabs-scrollbar">
      <div class="tabs-container">
        <div
          v-for="tab in tabsStore.tabsList"
          :key="tab.path"
          :class="['tab-item', { active: tab.path === tabsStore.activeTab }]"
          @click="handleTabClick(tab)"
        >
          <span class="tab-title">{{ tab.title }}</span>
          <el-icon v-if="tab.closable" @click.stop="handleTabClose(tab)">
            <Close />
          </el-icon>
        </div>
      </div>
    </el-scrollbar>
  </div>
</template>
```

### 3. 路由集成

在路由守卫中自动添加页签：

```javascript
// src/router/index.js
router.afterEach((to) => {
  const tabsStore = useTabsStore();
  if (to.path !== '/login' && !to.path.startsWith('/redirect')) {
    tabsStore.addTab(to);
  }
});
```

### 4. 布局集成

在 BasicLayout 中引入 TabsView 组件：

```vue
<el-container class="main-container">
  <el-header class="header">
    <Header />
  </el-header>
  
  <!-- 页签栏 -->
  <TabsView />
  
  <el-main class="main-content">
    <router-view />
  </el-main>
</el-container>
```

## 自定义配置

### 修改首页

如果需要修改默认的首页页签，在 `src/store/tabs.js` 中修改：

```javascript
const tabsList = ref([
  {
    path: '/your-home-page',  // 修改为你的首页路径
    name: 'YourHomePage',
    title: '你的首页',
    closable: false,
  },
]);
```

### 隐藏特定页面的页签

在路由配置中添加 `hidden: true`：

```javascript
{
  path: 'settings',
  name: 'Settings',
  component: () => import('@/views/settings/index.vue'),
  meta: { 
    title: '设置',
    hidden: true  // 不显示在页签栏
  }
}
```

### 页签持久化

如果需要在刷新后保留页签，可以使用 localStorage：

```javascript
// 保存页签
watch(tabsList, (newTabs) => {
  localStorage.setItem('tabs', JSON.stringify(newTabs));
}, { deep: true });

// 恢复页签
onMounted(() => {
  const savedTabs = localStorage.getItem('tabs');
  if (savedTabs) {
    tabsList.value = JSON.parse(savedTabs);
  }
});
```

## 样式自定义

页签样式可以在 `src/layouts/TabsView.vue` 中修改：

```css
.tab-item {
  height: 32px;
  padding: 0 12px;
  background: #f8f9fa;
  border: 1px solid #e8eaed;
  border-radius: 6px;
}

.tab-item.active {
  background: #e8f0fe;
  border-color: #1a73e8;
  color: #1a73e8;
}
```

## 使用示例

### 编程式添加页签

```javascript
import { useTabsStore } from '@/store/tabs';

const tabsStore = useTabsStore();

// 手动添加页签
tabsStore.addTab({
  path: '/custom-page',
  name: 'CustomPage',
  meta: { title: '自定义页面' }
});
```

### 编程式删除页签

```javascript
const tabsStore = useTabsStore();

// 删除指定页签
tabsStore.removeTab('/custom-page');

// 关闭当前页签
const router = useRouter();
const route = useRoute();
const nextPath = tabsStore.removeTab(route.path);
if (nextPath) {
  router.push(nextPath);
}
```

## 注意事项

1. **性能考虑** - 页签过多时会影响性能，建议限制最大数量或定期清理
2. **路由元信息** - 确保路由配置中包含 `title`，否则页签标题可能为空
3. **刷新功能** - 使用 `/redirect` 路由实现页面刷新，避免组件状态问题

## 常见问题

### Q: 为什么某些页面不显示页签？

A: 检查路由配置中是否设置了 `meta.hidden: true`。

### Q: 如何修改页签的默认行为？

A: 在 `src/store/tabs.js` 中修改 `addTab`、`removeTab` 等方法的逻辑。

### Q: 页签过多怎么办？

A: 可以添加最大数量限制，或实现"固定页签"功能，自动关闭最老的非固定页签。

## 相关文件

- `src/store/tabs.js` - 页签状态管理
- `src/layouts/TabsView.vue` - 页签组件
- `src/layouts/BasicLayout.vue` - 布局集成
- `src/router/index.js` - 路由守卫集成
- `src/views/redirect/index.vue` - 页面重定向
