<!-- src/views/about/index.vue -->
<template>
  <div class="about-container">
    <el-card>
      <template #header>
        <h2>关于页面</h2>
      </template>
      <p>这是一个自动生成的路由页面示例。</p>
      <p>只需要在 views 目录下创建 <code>文件夹/index.vue</code>，路由就会自动生成！</p>
      <el-divider />
      <div>
        <h3>访问路径</h3>
        <p>当前页面路径：<code>/about</code></p>
        <p>文件位置：<code>views/about/index.vue</code></p>
      </div>
    </el-card>
  </div>
</template>

<script setup>
defineOptions({
  name: '_about'
})
// 可以在这里添加页面逻辑
</script>

<style scoped>

code {
  background-color: #f5f5f5;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: monospace;
}
</style>
