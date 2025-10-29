// src/router/routes/static.js
// 本地静态路由配置（纯配置文件）

/**
 * 本地静态菜单配置
 * 这些菜单是基础功能，所有登录用户都能看到
 * 不需要服务端权限控制
 * 
 * 注意：需要权限的管理功能（如系统管理、内容管理）应该从服务端动态路由返回
 * 不要放在这里，否则所有用户都能访问
 */
export const localStaticMenus = [
  // 仪表板 - 所有用户都能访问
  {
    path: "/dashboard",
    name: "_dashboard",
    component: () => import("@/views/dashboard/index.vue"),
    meta: { 
      title: "仪表板", 
      icon: "dashboard",
      requiresAuth: true,
      sort: 1
    }
  },
  // 帮助中心 - 所有用户都能访问
  {
    path: "/help",
    name: "_help",
    component: () => import("@/views/help/index.vue"),
    meta: { 
      title: "帮助中心", 
      icon: "question-filled",
      requiresAuth: true,
      sort: 99
    }
  },
  // 富文本编辑器 - 所有用户都能访问
  {
    path: "/editor",
    name: "_editor",
    component: () => import("@/views/editor/index.vue"),
    meta: { 
      title: "富文本示例", 
      icon: "edit",
      requiresAuth: true,
      sort: 100
    }
  },
  // 路由示例 - 所有用户都能访问
  {
    path: "/routerPage",
    name: "_router_page",
    component: () => import("@/views/routerPage/index.vue"),
    meta: { 
      title: "路由示例", 
      icon: "edit",
      requiresAuth: true,
      sort: 101
    }
  }
];

