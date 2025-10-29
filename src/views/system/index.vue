<template>
  <div class="system-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>用户管理</span>
          <el-button type="primary">添加用户</el-button>
        </div>
      </template>
      
      <p>这是用户管理页面</p>
      <p>内容区域会根据实际内容自动调整高度</p>
    </el-card>
  </div>
</template>

<script setup>
defineOptions({
  name: 'System'
})
</script>

<style lang="scss" scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
