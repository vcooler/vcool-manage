# 路由重构总结

## 重构目标

简化路由配置系统，实现：
1. ✅ 本地配置静态路由
2. ✅ 服务端返回动态路由
3. ✅ 两种路由自动合并
4. ✅ 不需要配置权限 code
5. ✅ 不需要配置 routeMeta
6. ✅ 路由 name 自动生成（path 转 _ 形式，全小写）

## 修改的文件

### 1. `src/router/routes/static.js`
**主要变化：**
- 简化配置，移除复杂的权限匹配逻辑
- 移除 `routeMeta` 配置
- 添加 `pathToName()` 工具函数
- 导出 `localStaticMenus`（本地静态菜单）
- 导出 `staticLayoutRoute`（基础布局路由）

**新增内容：**
```javascript
// 路由命名规则：/userPath/sendMessage -> _userpath_sendmessage
export function pathToName(path) {
  return '_' + path.replace(/^\//, '').replace(/\//g, '_').toLowerCase();
}

// 本地静态菜单配置
export const localStaticMenus = [
  {
    path: "/dashboard",
    name: "_dashboard",
    component: () => import("@/views/dashboard/index.vue"),
    meta: { title: "仪表板", icon: "dashboard" }
  },
  // ...
];
```

### 2. `src/router/utils/transform.js`
**主要变化：**
- 移除复杂的权限过滤函数
- 新增 `transformBackendRoutes()`：将服务端路由转换为前端路由格式
- 新增 `mergeRoutes()`：合并本地静态路由和服务端动态路由

**核心功能：**
```javascript
// 转换服务端返回的路由格式
export function transformBackendRoutes(backendRoutes) {
  // 自动生成 name
  // 自动处理 component 动态导入
  // 递归处理子路由
}

// 合并路由
export function mergeRoutes(localRoutes, backendRoutes) {
  return [...localRoutes, ...backendRoutes];
}
```

### 3. `src/router/index.js`
**主要变化：**
- 更新路由添加逻辑
- 使用新的 `transformBackendRoutes()` 转换服务端路由
- 使用 `mergeRoutes()` 合并本地和服务端路由
- 添加详细的控制台日志

**新流程：**
```javascript
async function addDynamicRoutes() {
  // 1. 获取服务端动态路由
  const backendRoutes = userStore.dynamicRoutes || [];
  
  // 2. 转换格式
  const transformedRoutes = transformBackendRoutes(backendRoutes);
  
  // 3. 合并路由
  const mergedChildren = mergeRoutes(staticLayoutRoute.children, transformedRoutes);
  
  // 4. 添加到路由表
  router.addRoute(layoutRoute);
}
```

### 4. `src/store/user.js`
**主要变化：**
- 移除 `permissions` 和 `menus` 字段
- 新增 `dynamicRoutes` 字段
- 更新登录和获取用户信息的逻辑

**核心变化：**
```javascript
export const useUserStore = defineStore("user", () => {
  const dynamicRoutes = ref([]); // 服务端返回的动态路由

  const login = async (loginData) => {
    const response = await userApi.login(loginData);
    dynamicRoutes.value = response.data.userInfo.dynamicRoutes || [];
    // ...
  };

  const getUserInfo = async () => {
    const response = await userApi.getUserInfo();
    dynamicRoutes.value = response.data.dynamicRoutes || [];
    // ...
  };
});
```

### 5. `src/layouts/Sidebar.vue`
**主要变化：**
- 更新监听字段：从 `userStore.menus` 改为 `userStore.dynamicRoutes`

```javascript
// 监听用户动态路由变化，强制刷新侧边栏
watch(() => userStore.dynamicRoutes, () => {
  refreshKey.value++;
}, { deep: true });
```

## 新增的文件

### 1. `DYNAMIC_ROUTE_GUIDE.md`
完整的使用指南，包含：
- 路由命名规则说明
- 本地静态路由配置方法
- 服务端动态路由格式
- 后端接口示例
- 常见问题解答

### 2. `src/store/mock-dynamic-routes.example.js`
服务端动态路由示例，包含：
- 管理员路由示例
- 普通用户路由示例
- 访客路由示例
- 带自定义 meta 的路由示例
- 如何在开发环境使用的说明

## 路由命名规则

| path | name |
|------|------|
| `/dashboard` | `_dashboard` |
| `/userPath/sendMessage` | `_userpath_sendmessage` |
| `/system/user/list` | `_system_user_list` |
| `/content/article` | `_content_article` |

## 服务端返回格式

```json
{
  "code": 200,
  "data": {
    "userInfo": {
      "id": 1,
      "username": "admin",
      "dynamicRoutes": [
        {
          "path": "/system",
          "title": "系统管理",
          "icon": "setting",
          "component": "system/index",
          "children": [...]
        }
      ]
    }
  }
}
```

## 使用示例

### 本地配置静态菜单

编辑 `src/router/routes/static.js`：

```javascript
export const localStaticMenus = [
  {
    path: "/dashboard",
    name: "_dashboard",
    component: () => import("@/views/dashboard/index.vue"),
    meta: { title: "仪表板", icon: "dashboard" }
  },
  {
    path: "/help",
    name: "_help",
    component: () => import("@/views/help/index.vue"),
    meta: { title: "帮助中心", icon: "document" }
  }
];
```

### 服务端返回动态路由

登录接口或获取用户信息接口返回：

```json
{
  "dynamicRoutes": [
    {
      "path": "/system",
      "title": "系统管理",
      "icon": "setting",
      "component": "system/index"
    },
    {
      "path": "/content/article",
      "title": "文章管理",
      "icon": "edit",
      "component": "content/article/index"
    }
  ]
}
```

## 优势

1. **简单**：不需要配置复杂的权限码和 routeMeta
2. **灵活**：支持本地静态路由 + 服务端动态路由
3. **自动化**：路由 name 自动生成，无需手动配置
4. **清晰**：服务端只需返回简单的路由配置
5. **统一**：所有路由遵循相同的命名规则

## 迁移指南

如果你之前使用的是旧的权限系统，需要：

1. **后端接口**：修改返回格式，将 `menus` 改为 `dynamicRoutes`
2. **路由配置**：在 `static.js` 中配置本地静态菜单
3. **测试**：确保所有路由的 `component` 路径正确

## 控制台日志

登录后，控制台会显示：

```
服务端动态路由: [...]
已添加路由，总计菜单数: 5
- 本地静态菜单: 3
- 服务端动态路由: 2
```

## 常见问题

### Q: 路由添加了但页面显示 404？
A: 检查 `component` 路径是否正确，确保对应的 `.vue` 文件存在。

### Q: 菜单不显示？
A: 检查 `userStore.dynamicRoutes` 的值，确保服务端返回了正确的数据。

### Q: 如何隐藏某个菜单？
A: 在路由的 `meta` 中添加 `hidden: true`。

### Q: 如何自定义路由排序？
A: 在路由的 `meta` 中添加 `sort` 字段。

## 相关文档

- [DYNAMIC_ROUTE_GUIDE.md](./DYNAMIC_ROUTE_GUIDE.md) - 完整使用指南
- [mock-dynamic-routes.example.js](./src/store/mock-dynamic-routes.example.js) - 示例数据

## 总结

本次重构大幅简化了路由配置系统，移除了复杂的权限匹配逻辑，使用更直观的方式来管理本地静态路由和服务端动态路由。

