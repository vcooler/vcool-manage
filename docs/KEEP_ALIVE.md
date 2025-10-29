# Keep-Alive 路由缓存说明

## 功能概述

系统已集成 Vue 的 `keep-alive` 组件，用于缓存路由组件的状态，提升用户体验。

## ✨ 特性

- 🔄 **自动缓存** - 所有访问过的页面自动缓存
- 📑 **配合页签** - 缓存与页签列表同步
- 🗑️ **智能清理** - 关闭页签时自动清除缓存
- 📜 **滚动位置保持** - 自动保存和恢复每个页面的滚动位置
- ⚡ **性能优化** - 避免重复渲染，保持页面状态

## 🎯 工作原理

### 1. 缓存规则

```vue
<keep-alive :include="cachedViews">
  <component :is="Component" :key="route.path" />
</keep-alive>
```

- **`cachedViews`** - 根据打开的页签动态计算需要缓存的组件名称
- 只缓存在页签中打开的页面
- 关闭页签时自动移除缓存

### 2. 缓存列表计算

```javascript
const cachedViews = computed(() => {
  return tabsStore.tabsList.map(tab => tab.name).filter(Boolean);
});
```

- 从页签列表提取组件名称（`name` 字段）
- 动态更新缓存列表
- 与页签状态完全同步

### 3. 缓存生命周期

```
打开页面 → 添加到页签 → 组件名加入缓存列表 → 组件被缓存
滚动页面 → 实时保存滚动位置
切换页面 → 恢复之前保存的滚动位置
关闭页签 → 从页签移除 → 组件名移出缓存列表 → 缓存被清除
```

### 4. 滚动位置保持

系统会自动保存每个页面的滚动位置：

```javascript
// 监听滚动事件
const handleScroll = () => {
  scrollPositions.value[route.path] = {
    scrollTop: mainContentRef.value.$el.scrollTop,
    scrollLeft: mainContentRef.value.$el.scrollLeft
  };
};

// 路由切换时恢复
watch(() => route.path, () => {
  nextTick(() => {
    if (scrollPositions.value[route.path]) {
      const { scrollTop, scrollLeft } = scrollPositions.value[route.path];
      mainContentRef.value.$el.scrollTop = scrollTop;
      mainContentRef.value.$el.scrollLeft = scrollLeft;
    }
  });
});
```

## 📝 组件要求

要使组件能被正确缓存，需要满足以下条件：

### 1. 组件必须有 `name` 属性

**❌ 错误示例：**
```vue
<template>
  <div>我的页面</div>
</template>

<script setup>
// 没有定义 name
</script>
```

**✅ 正确示例：**
```vue
<template>
  <div>我的页面</div>
</template>

<script>
export default {
  name: 'Dashboard' // 必须与路由配置中的 name 一致
}
</script>

<script setup>
// 页面逻辑
</script>
```

**或者使用单个 script 标签：**
```vue
<template>
  <div>我的页面</div>
</template>

<script setup>
// 注意：Vue 3.3+ 支持在 script setup 中定义组件名
defineOptions({
  name: 'Dashboard'
})

// 页面逻辑
</script>
```

### 2. 组件名必须与路由名称一致

**路由配置：**
```javascript
{
  path: 'dashboard',
  name: 'Dashboard', // ← 路由 name
  component: () => import('@/views/dashboard/index.vue'),
  meta: { title: '仪表板' }
}
```

**组件定义：**
```vue
<script>
export default {
  name: 'Dashboard' // ← 必须与路由 name 一致
}
</script>
```

## 🔧 生命周期钩子

缓存的组件可以使用特殊的生命周期钩子：

### activated

组件被激活时调用（从缓存中恢复）

```vue
<script setup>
import { onActivated } from 'vue';

onActivated(() => {
  console.log('组件被激活');
  // 可以在这里刷新数据、重新订阅事件等
});
</script>
```

### deactivated

组件被停用时调用（进入缓存状态）

```vue
<script setup>
import { onDeactivated } from 'vue';

onDeactivated(() => {
  console.log('组件被停用');
  // 可以在这里暂停定时器、取消订阅等
});
</script>
```

### 完整示例

```vue
<template>
  <div class="dashboard">
    <h1>{{ title }}</h1>
    <p>访问次数：{{ visitCount }}</p>
    <p>当前时间：{{ currentTime }}</p>
  </div>
</template>

<script>
export default {
  name: 'Dashboard' // 必须定义 name
}
</script>

<script setup>
import { ref, onMounted, onActivated, onDeactivated, onUnmounted } from 'vue';

const title = ref('仪表板');
const visitCount = ref(0);
const currentTime = ref('');
let timer = null;

// 首次挂载
onMounted(() => {
  console.log('组件挂载');
  visitCount.value++;
  startTimer();
});

// 每次激活（从缓存恢复）
onActivated(() => {
  console.log('组件激活');
  visitCount.value++;
  startTimer();
  // 可以在这里刷新数据
});

// 每次停用（进入缓存）
onDeactivated(() => {
  console.log('组件停用');
  stopTimer();
});

// 组件销毁（从 DOM 中移除）
onUnmounted(() => {
  console.log('组件销毁');
  stopTimer();
});

function startTimer() {
  timer = setInterval(() => {
    currentTime.value = new Date().toLocaleTimeString();
  }, 1000);
}

function stopTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}
</script>
```

## 🎛️ 排除特定页面

如果某些页面不需要缓存，可以在路由 meta 中配置：

```javascript
{
  path: 'settings',
  name: 'Settings',
  component: () => import('@/views/settings/index.vue'),
  meta: { 
    title: '设置',
    noCache: true // 标记不缓存
  }
}
```

然后修改 `BasicLayout.vue` 的缓存逻辑：

```javascript
const cachedViews = computed(() => {
  return tabsStore.tabsList
    .filter(tab => !tab.noCache) // 过滤不需要缓存的页面
    .map(tab => tab.name)
    .filter(Boolean);
});
```

## ⚠️ 注意事项

### 1. 组件命名规范

- 组件 `name` 必须使用 PascalCase（大驼峰）
- 必须与路由配置中的 `name` 完全一致
- 不能重复，确保全局唯一

### 2. 性能考虑

- 缓存的组件会占用内存
- 建议控制同时打开的页签数量
- 可以实现最大缓存数限制

### 3. 状态管理

- 缓存的组件状态会保留
- 需要刷新数据时，在 `onActivated` 中处理
- 定时器、WebSocket 等需要在 `onDeactivated` 中清理

### 4. 表单数据

- 缓存会保留表单输入
- 如需重置，在 `onActivated` 中手动清理
- 或使用 `:key` 强制重新渲染

## 🔄 手动清除缓存

如果需要手动清除某个页面的缓存：

```javascript
import { useTabsStore } from '@/store/tabs';

const tabsStore = useTabsStore();

// 先关闭页签（会自动清除缓存）
tabsStore.removeTab('/dashboard');

// 如果需要立即重新打开
router.push('/dashboard');
```

## 📊 调试技巧

### 查看当前缓存的组件

在浏览器控制台：

```javascript
// 查看页签列表
console.log(useTabsStore().tabsList);

// 查看缓存的组件名称
console.log(useTabsStore().tabsList.map(t => t.name));
```

### 使用 Vue DevTools

1. 打开 Vue DevTools
2. 查看 Components 面板
3. 找到 `KeepAlive` 组件
4. 查看 `cache` 属性，可以看到所有缓存的组件

## 🎯 最佳实践

1. **始终定义组件名称** - 确保每个页面组件都有 `name`
2. **命名保持一致** - 组件名与路由名保持一致
3. **合理使用生命周期** - 在 `activated` 中刷新数据
4. **及时清理资源** - 在 `deactivated` 中清理定时器、订阅等
5. **控制缓存数量** - 避免打开过多页签影响性能

## 🔗 相关文档

- [页签功能文档](./TABS.md)
- [Vue Keep-Alive 官方文档](https://cn.vuejs.org/guide/built-ins/keep-alive.html)
