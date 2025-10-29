// src/router/routes/constant.js
// 常量路由（不包含 Layout 的独立页面）
// 通过 meta.requiresAuth 控制是否需要登录

export const constantRoutes = [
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
  {
    path: "/order",
    name: "Order",
    component: () => import("@/views/order/index.vue"),
    meta: { 
      title: "订单",
      requiresAuth: false  // 不需要登录（公开页面）
    },
  },
];
