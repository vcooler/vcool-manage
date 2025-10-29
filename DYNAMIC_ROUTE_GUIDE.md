# 动态路由配置指南

本指南说明如何配置本地静态路由和服务端动态路由。

## 概述

系统支持两种路由：
1. **本地静态路由**：在前端代码中配置，不需要服务端权限，登录后始终显示
2. **服务端动态路由**：由服务端返回，根据用户权限动态加载

最终菜单 = 本地静态路由 + 服务端动态路由

## 路由命名规则

所有路由的 `name` 字段遵循以下规则：
- 将 `path` 中的 `/` 替换为 `_`
- 开头添加 `_`
- 全部转为小写

**示例：**
- `/dashboard` → `_dashboard`
- `/userPath/sendMessage` → `_userpath_sendmessage`
- `/system/user/list` → `_system_user_list`

## 1. 配置本地静态路由

在 `src/router/routes/static.js` 中配置本地静态菜单：

```javascript
export const localStaticMenus = [
  {
    path: "/dashboard",
    name: "_dashboard",  // 使用命名规则
    component: () => import("@/views/dashboard/index.vue"),
    meta: { 
      title: "仪表板", 
      icon: "dashboard",
    }
  },
  {
    path: "/help",
    name: "_help",
    component: () => import("@/views/help/index.vue"),
    meta: { 
      title: "帮助中心", 
      icon: "document",
    }
  },
  // 添加更多本地静态菜单...
];
```

### 路由配置说明

| 字段 | 必填 | 说明 |
|------|------|------|
| `path` | ✅ | 路由路径，以 `/` 开头 |
| `name` | ✅ | 路由名称，遵循命名规则 |
| `component` | ✅ | 组件路径 |
| `meta.title` | ✅ | 菜单显示的标题 |
| `meta.icon` | ❌ | 菜单图标，默认为 `document` |

## 2. 服务端动态路由格式

服务端应该返回如下格式的动态路由数组：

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
          "component": "system/index"
        },
        {
          "path": "/user/list",
          "title": "用户列表",
          "icon": "user",
          "component": "user/list/index"
        },
        {
          "path": "/order/statistics",
          "title": "订单统计",
          "icon": "data-analysis",
          "component": "order/statistics/index",
          "children": [
            {
              "path": "/order/statistics/detail",
              "title": "统计详情",
              "icon": "document",
              "component": "order/statistics/detail/index"
            }
          ]
        }
      ]
    }
  }
}
```

### 服务端路由字段说明

| 字段 | 必填 | 说明 |
|------|------|------|
| `path` | ✅ | 路由路径，以 `/` 开头 |
| `title` | ✅ | 菜单显示的标题 |
| `icon` | ❌ | 菜单图标，默认为 `document` |
| `component` | ✅ | 组件路径（相对于 `@/views/`），不需要 `.vue` 后缀 |
| `children` | ❌ | 子路由数组，格式相同 |

### 组件路径说明

- `component` 字段是相对于 `@/views/` 的路径
- **不需要**包含 `.vue` 后缀
- 系统会自动转换为 `@/views/${component}.vue`

**示例：**
- `"component": "system/index"` → `@/views/system/index.vue`
- `"component": "user/list/index"` → `@/views/user/list/index.vue`

## 3. 后端接口示例

### 3.1 登录接口

**请求：** `POST /api/login`

```json
{
  "username": "admin",
  "password": "123456"
}
```

**响应：**

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userInfo": {
      "id": 1,
      "username": "admin",
      "dynamicRoutes": [
        {
          "path": "/system",
          "title": "系统管理",
          "icon": "setting",
          "component": "system/index"
        }
      ]
    }
  }
}
```

### 3.2 获取用户信息接口

**请求：** `GET /api/user/info`

**响应：**

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "id": 1,
    "username": "admin",
    "dynamicRoutes": [
      {
        "path": "/system",
        "title": "系统管理",
        "icon": "setting",
        "component": "system/index"
      }
    ]
  }
}
```

## 4. 前端路由处理流程

1. 用户登录或刷新页面
2. 系统获取用户信息和动态路由（从 `userInfo.dynamicRoutes`）
3. 将服务端返回的动态路由转换为前端路由格式
   - 自动生成 `name` 字段（遵循命名规则）
   - 将 `component` 路径转换为动态导入
4. 合并本地静态路由和服务端动态路由
5. 添加到 Vue Router
6. 侧边栏显示所有菜单

## 5. 测试动态路由

### 5.1 Mock 数据（开发环境）

如果服务端接口还未就绪，可以在 `src/api/user.js` 中添加 mock 数据：

```javascript
// 临时 mock 数据
const mockDynamicRoutes = [
  {
    path: "/system",
    title: "系统管理",
    icon: "setting",
    component: "system/index"
  },
  {
    path: "/user/profile",
    title: "个人资料",
    icon: "user",
    component: "user/profile/index"
  }
];

export const userApi = {
  async getUserInfo() {
    return {
      data: {
        id: 1,
        username: "admin",
        dynamicRoutes: mockDynamicRoutes
      }
    };
  }
};
```

### 5.2 验证路由是否生效

登录后，打开浏览器控制台，你会看到类似的日志：

```
服务端动态路由: [...]
已添加路由，总计菜单数: 5
- 本地静态菜单: 3
- 服务端动态路由: 2
```

## 6. 常见问题

### Q1: 路由添加了但页面显示 404？

**原因：** `component` 路径不正确，组件文件不存在

**解决：**
1. 检查 `component` 路径是否正确
2. 确保对应的 `.vue` 文件存在于 `src/views/` 目录
3. 检查控制台是否有组件加载错误

### Q2: 菜单不显示？

**原因：**
1. 服务端未返回 `dynamicRoutes` 字段
2. 路由配置中缺少必填字段

**解决：**
1. 检查 `userStore.dynamicRoutes` 的值
2. 确保服务端返回的数据格式正确
3. 检查路由配置是否包含 `path`、`title`、`component`

### Q3: 想要隐藏某个菜单？

在路由的 `meta` 中添加 `hidden: true`：

```javascript
{
  path: "/hidden-page",
  title: "隐藏页面",
  icon: "document",
  component: "hidden/index",
  meta: {
    hidden: true  // 不在菜单中显示
  }
}
```

### Q4: 如何自定义路由排序？

在路由的 `meta` 中添加 `sort` 字段（数字越小越靠前）：

```javascript
{
  path: "/important",
  title: "重要页面",
  icon: "star",
  component: "important/index",
  meta: {
    sort: 1  // 排在最前面
  }
}
```

## 7. 工具函数

### pathToName

将路由路径转换为路由名称：

```javascript
import { pathToName } from '@/router/routes/static';

pathToName('/dashboard');              // '_dashboard'
pathToName('/user/profile');           // '_user_profile'
pathToName('/system/user/list');       // '_system_user_list'
```

## 8. 示例：完整的动态路由配置

服务端返回：

```json
{
  "code": 200,
  "data": {
    "userInfo": {
      "dynamicRoutes": [
        {
          "path": "/content",
          "title": "内容管理",
          "icon": "document",
          "component": "content/index",
          "children": [
            {
              "path": "/content/article",
              "title": "文章管理",
              "icon": "edit",
              "component": "content/article/index"
            },
            {
              "path": "/content/category",
              "title": "分类管理",
              "icon": "folder",
              "component": "content/category/index"
            }
          ]
        },
        {
          "path": "/data/report",
          "title": "数据报表",
          "icon": "data-analysis",
          "component": "data/report/index"
        }
      ]
    }
  }
}
```

转换后的前端路由：

```javascript
[
  // 本地静态路由
  { path: '/dashboard', name: '_dashboard', ... },
  { path: '/help', name: '_help', ... },
  
  // 服务端动态路由（自动转换）
  {
    path: '/content',
    name: '_content',
    component: () => import('@/views/content/index.vue'),
    meta: { title: '内容管理', icon: 'document' },
    children: [
      {
        path: '/content/article',
        name: '_content_article',
        component: () => import('@/views/content/article/index.vue'),
        meta: { title: '文章管理', icon: 'edit' }
      },
      {
        path: '/content/category',
        name: '_content_category',
        component: () => import('@/views/content/category/index.vue'),
        meta: { title: '分类管理', icon: 'folder' }
      }
    ]
  },
  {
    path: '/data/report',
    name: '_data_report',
    component: () => import('@/views/data/report/index.vue'),
    meta: { title: '数据报表', icon: 'data-analysis' }
  }
]
```

## 9. 总结

- ✅ **简单**：不需要配置复杂的权限码
- ✅ **灵活**：本地静态 + 服务端动态
- ✅ **自动**：路由名称自动生成
- ✅ **清晰**：服务端只需返回简单的路由配置

有任何问题，请查看控制台日志或参考本指南。

