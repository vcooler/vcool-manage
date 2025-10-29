// src/router/utils/helpers.js
// 路由工具函数

/**
 * 将 path 转换为路由 name
 * 规则：/userPath/sendMessage -> _userpath_sendmessage
 * @param {string} path - 路由路径
 * @returns {string} 路由名称
 */
export function pathToName(path) {
  // 移除开头的 /，替换所有 / 为 _，转小写
  return '_' + path.replace(/^\//, '').replace(/\//g, '_').toLowerCase();
}

