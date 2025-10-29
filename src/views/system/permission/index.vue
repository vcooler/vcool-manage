<template>
  <div class="page-container">
    <div class="page-header">
      <h2>🔑 权限管理</h2>
      <p>管理系统权限和访问控制</p>
    </div>
    <div class="page-content">
      <el-alert 
        title="权限管理页面" 
        type="info" 
        description="这是权限管理页面，管理员可以在这里配置系统权限。"
        show-icon 
        :closable="false"
      />
    </div>
  </div>
</template>

<script setup>
// 权限管理相关逻辑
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

