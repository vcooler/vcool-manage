<template>
  <div class="page-container">
    <div class="page-header">
      <h2>📋 角色管理</h2>
      <p>管理系统角色和权限分配</p>
    </div>
    <div class="page-content">
      <el-alert 
        title="角色管理页面" 
        type="info" 
        description="这是角色管理页面，管理员可以在这里管理系统角色。"
        show-icon 
        :closable="false"
      />
    </div>
  </div>
</template>

<script setup>
// 角色管理相关逻辑
</script>

<style scoped>
.page-container {
  padding: 20px;
}

.page-header {
  margin-bottom: 24px;
}

.page-header h2 {
  font-size: 24px;
  color: #202124;
  margin: 0 0 8px 0;
}

.page-header p {
  color: #5f6368;
  margin: 0;
}

.page-content {
  background: white;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
</style>

