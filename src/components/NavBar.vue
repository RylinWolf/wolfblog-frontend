<script lang="ts" setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const isLogin = computed(() => !!localStorage.getItem('token'))
</script>

<template>
  <el-menu default-active="/" mode="horizontal" router>
    <el-menu-item id="logo" @click="router.push('/')">Wolf Blog</el-menu-item>
    <el-menu-item index="/">首页</el-menu-item>
    <el-menu-item index="/article/edit"> 发布文章 </el-menu-item>
    <el-sub-menu class="last-item" index="/admin">
      <template #title>管理</template>
      <el-menu-item index="/admin">管理员</el-menu-item>
    </el-sub-menu>

    <el-menu-item v-if="isLogin" index="/profile">个人主页</el-menu-item>
    <el-menu-item v-else index="/login">登录</el-menu-item>
  </el-menu>
</template>

<style scoped>
#logo {
  font-weight: bold;
  font-size: 1.1em;
  cursor: pointer;
}

.last-item {
  margin-right: auto;
}
</style>
