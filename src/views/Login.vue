<script lang="ts" setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { userService } from '@/services/user'

const loading = ref(false)
const form = ref({ account: '', password: '' })

const submit = async () => {
  if (!form.value.account || !form.value.password) {
    ElMessage.error('请输入账号和密码')
    return
  }
  loading.value = true
  try {
    const res = await userService.login(form.value)
    if (res.success) {
      ElMessage.success('登录成功')
      localStorage.setItem('token', res.data.token)
      window.location.href = '/'
    } else {
      ElMessage.error(res.message || '登录失败')
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="page">
    <el-card class="box">
      <h2>登录</h2>
      <el-form :model="form" label-width="80">
        <el-form-item label="账号">
          <el-input v-model="form.account" placeholder="账号或邮箱" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" placeholder="密码" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loading" @click="submit">登录</el-button>
          <el-button link @click="$router.push('/register')">去注册</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<style scoped>
.page { display: flex; justify-content: center; padding: 24px; }
.box { width: 420px; }
</style>
