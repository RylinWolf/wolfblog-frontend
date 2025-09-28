<script lang="ts" setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { userService } from '@/services/user'

const loading = ref(false)
const form = ref({ username: '', email: '', password: '' })

const submit = async () => {
  if (!form.value.username || !form.value.email || !form.value.password) {
    ElMessage.error('请填写完整信息')
    return
  }
  loading.value = true
  try {
    const res = await userService.register(form.value)
    if (res.success) {
      ElMessage.success('注册成功')
      localStorage.setItem('token', res.data.token)
      window.location.href = '/'
    } else {
      ElMessage.error(res.message || '注册失败')
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="page">
    <el-card class="box">
      <h2>注册</h2>
      <el-form :model="form" label-width="80">
        <el-form-item label="用户名"><el-input v-model="form.username" /></el-form-item>
        <el-form-item label="邮箱"><el-input v-model="form.email" type="email" /></el-form-item>
        <el-form-item label="密码"><el-input v-model="form.password" type="password" /></el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loading" @click="submit">注册</el-button>
          <el-button link @click="$router.push('/login')">去登录</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<style scoped>
.page { display: flex; justify-content: center; padding: 24px; }
.box { width: 480px; }
</style>
