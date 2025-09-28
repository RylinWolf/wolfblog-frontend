<script lang="ts" setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isLogin = computed(() => !!localStorage.getItem('token'))

const go = (path: string) => router.push(path)
</script>

<template>
  <div class="page">
    <el-card class="box">
      <h2>个人主页</h2>
      <el-alert title="待实现：获取/修改当前用户资料（头像、昵称、邮箱、手机号、生日、签名）" type="info" show-icon />

      <el-divider />
      <div v-if="isLogin" class="grid">
        <el-card class="entry" shadow="hover" @click="go('/follow')">
          <div class="entry-title">关注/订阅</div>
          <div class="entry-desc">关注用户、取消关注、查看关注列表</div>
        </el-card>
        <el-card class="entry" shadow="hover" @click="go('/favorites')">
          <div class="entry-title">我的收藏夹</div>
          <div class="entry-desc">管理收藏夹，查看收藏文章</div>
        </el-card>
        <el-card class="entry" shadow="hover" @click="go('/part')">
          <div class="entry-title">我的分区</div>
          <div class="entry-desc">分区结构管理与可见性</div>
        </el-card>
        <el-card class="entry" shadow="hover" @click="go('/tag')">
          <div class="entry-title">我的常用标签</div>
          <div class="entry-desc">管理个人常用标签</div>
        </el-card>
      </div>
      <div v-else>
        <el-result icon="info" title="请先登录">
          <template #extra>
            <el-button type="primary" @click="go('/login')">去登录</el-button>
          </template>
        </el-result>
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.page { display:flex; justify-content:center; padding:16px; }
.box { width:100%; max-width:960px; }
.grid { display:grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.entry { cursor:pointer; }
.entry-title { font-weight:600; margin-bottom:6px; }
.entry-desc { color:#888; font-size:12px; }
</style>
