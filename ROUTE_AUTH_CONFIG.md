# 路由登录权限配置说明

## 🎯 概述

通过 `meta.requiresAuth` 配置来控制路由是否需要登录。

---

## 📋 配置规则

### 默认行为
- **包含在 Layout 中的路由** → 默认需要登录
- **constant.js 中的独立页面** → 默认不需要登录

### 配置方式
在路由的 `meta` 中添加 `requiresAuth` 属性：

```javascript
meta: {
  title: "页面标题",
  requiresAuth: false  // true: 需要登录, false: 不需要登录
}
```

---

## 🔧 使用示例

### 1. 不需要登录的独立页面

在 `constant.js` 中配置：

```javascript
export const constantRoutes = [
  // 登录页 - 不需要登录
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/login/index.vue"),
    meta: { 
      title: "登录", 
      hidden: true,
      requiresAuth: false  // 不需要登录
    },
  },
  
  // 公开订单页 - 不需要登录
  {
    path: "/order",
    name: "Order",
    component: () => import("@/views/order/index.vue"),
    meta: { 
      title: "订单查询",
      requiresAuth: false  // 公开页面，无需登录
    },
  },
  
  // 帮助页面 - 不需要登录
  {
    path: "/help-public",
    name: "HelpPublic",
    component: () => import("@/views/help-public/index.vue"),
    meta: { 
      title: "帮助中心",
      requiresAuth: false  // 公开访问
    },
  },
];
```

### 2. 需要登录的页面（Layout 内）

在 `static.js` 中配置：

```javascript
export const localStaticMenus = [
  // 仪表板 - 需要登录
  {
    path: "/dashboard",
    name: "_dashboard",
    component: () => import("@/views/dashboard/index.vue"),
    meta: { 
      title: "仪表板", 
      icon: "dashboard",
      requiresAuth: true  // 需要登录
    }
  },
];
```

### 3. 服务端动态路由

服务端返回的路由会自动添加到 Layout 中，默认需要登录：

```json
{
  "dynamicRoutes": [
    {
      "path": "/system",
      "title": "系统管理",
      "icon": "setting",
      "component": "system/index"
    }
  ]
}
```

这些路由会被 `transformBackendRoutes` 处理，默认 `requiresAuth: true`。

---

## 🔐 路由守卫逻辑

```javascript
router.beforeEach(async (to, from, next) => {
  // 1. 检查路由是否需要登录（默认需要）
  const requiresAuth = to.meta.requiresAuth !== false;

  // 2. 不需要登录的页面，直接放行
  if (!requiresAuth) {
    next();
    return;
  }

  // 3. 需要登录但未登录，跳转到登录页
  if (!userStore.isLogin) {
    next("/login");
    return;
  }

  // 4. 已登录，继续处理...
});
```

---

## 📂 文件分类

### constant.js - 独立页面（不包含 Layout）
- 登录页
- 404 页面
- 公开访问的页面（订单查询、帮助等）

**特点：**
- 不包含在 Layout 中
- 可以配置 `requiresAuth: false` 实现公开访问
- 不会出现在侧边栏菜单

### static.js - 本地静态菜单（包含 Layout）
- 仪表板
- 帮助中心
- 其他内部功能页面

**特点：**
- 包含在 Layout 中
- 默认需要登录
- 会出现在侧边栏菜单

### special.js - 特殊路由（包含 Layout）
- 详情页（带参数）
- 编辑页（带参数）

**特点：**
- 包含在 Layout 中
- 默认需要登录
- 不会出现在侧边栏菜单（hidden: true）

---

## 🎯 配置决策树

```
┌─────────────────────────────────┐
│ 页面需要包含 Layout 吗？         │
└──────┬──────────────────────────┘
       │
       ├── 是 → 添加到 static.js 或由服务端返回
       │        └─ requiresAuth: true（默认需要登录）
       │
       └── 否 → 添加到 constant.js
                ├─ 需要登录？
                │  ├── 是 → requiresAuth: true（或省略）
                │  └── 否 → requiresAuth: false
```

---

## 📊 配置对比

| 场景 | 文件位置 | Layout | requiresAuth | 菜单显示 |
|------|---------|--------|--------------|---------|
| 登录页 | constant.js | ❌ | false | ❌ |
| 404页面 | constant.js | ❌ | false | ❌ |
| 公开订单查询 | constant.js | ❌ | false | ❌ |
| 仪表板 | static.js | ✅ | true | ✅ |
| 系统管理 | 服务端 | ✅ | true | ✅ |
| 详情页 | special.js | ✅ | true | ❌ |

---

## 🔄 迁移指南

### 旧代码
```javascript
// 之前：通过路径判断
if (to.path === "/login") {
  next();
  return;
}
```

### 新代码
```javascript
// 现在：通过 meta 配置
const requiresAuth = to.meta.requiresAuth !== false;
if (!requiresAuth) {
  next();
  return;
}
```

---

## ✅ 最佳实践

### 1. 明确配置
虽然有默认值，但建议明确配置：

```javascript
// ✅ 推荐：明确配置
meta: { 
  title: "订单查询",
  requiresAuth: false  // 明确表示不需要登录
}

// ⚠️ 不推荐：依赖默认值
meta: { 
  title: "仪表板"
  // 依赖默认行为
}
```

### 2. 合理分类
- **公开页面** → constant.js + requiresAuth: false
- **需要登录的独立页面** → constant.js + requiresAuth: true
- **后台功能页面** → static.js 或服务端返回

### 3. 添加注释
```javascript
{
  path: "/order",
  name: "Order",
  component: () => import("@/views/order/index.vue"),
  meta: { 
    title: "订单查询",
    requiresAuth: false  // 公开页面，支持游客查询订单
  },
}
```

---

## 🎓 常见场景

### 场景 1：公开帮助页面
```javascript
// constant.js
{
  path: "/help",
  name: "Help",
  component: () => import("@/views/help/index.vue"),
  meta: { 
    title: "帮助中心",
    requiresAuth: false  // 无需登录即可查看
  },
}
```

### 场景 2：注册页面
```javascript
// constant.js
{
  path: "/register",
  name: "Register",
  component: () => import("@/views/register/index.vue"),
  meta: { 
    title: "用户注册",
    requiresAuth: false  // 未登录用户可访问
  },
}
```

### 场景 3：订单详情（需要登录）
```javascript
// special.js
{
  path: "order/:id",
  name: "OrderDetail",
  component: () => import("@/views/order/detail.vue"),
  meta: { 
    title: "订单详情",
    hidden: true,
    requiresAuth: true  // 需要登录查看
  },
}
```

---

## 🚨 注意事项

1. **默认行为**
   - Layout 内的路由默认需要登录
   - `requiresAuth !== false` 表示需要登录

2. **配置优先级**
   - meta.requiresAuth 显式配置优先
   - 未配置时，默认需要登录（安全优先）

3. **服务端路由**
   - 服务端返回的路由自动包含在 Layout 中
   - 默认需要登录
   - 如需公开访问，应在前端 constant.js 中配置

4. **测试建议**
   - 退出登录后测试公开页面是否可访问
   - 确认需要登录的页面被正确拦截

---

## 📝 总结

- ✅ 通过 `meta.requiresAuth` 统一控制登录权限
- ✅ constant.js 中的独立页面可配置为公开访问
- ✅ Layout 内的页面默认需要登录
- ✅ 灵活、清晰、易于维护

**现在可以轻松控制每个路由的登录权限！** 🎉

