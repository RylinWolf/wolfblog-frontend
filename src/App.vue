<script lang="ts" setup>
import { ref } from 'vue'
import { ElConfigProvider } from 'element-plus'
import type { ComponentSize } from 'element-plus'
import NavBar from '@/components/NavBar.vue'

const zIndex = ref(3000)
const size = ref<ComponentSize>('small')
</script>

<template>
  <el-config-provider :size="size" :z-index="zIndex">
    <NavBar />
    <router-view />
  </el-config-provider>
</template>

<style scoped></style>
