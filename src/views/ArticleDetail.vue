<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { articleService, type ArticleVo } from '@/services/article'

const route = useRoute()
const id = Number(route.params.id)
const loading = ref(false)
// 如果从编辑/发布页跳转，优先使用路由状态中的数据，避免重复 GET
const initial = (route.state as any)?.article as ArticleVo | undefined
const article = ref<ArticleVo | null>(initial || null)

const fetchData = async () => {
  if (article.value) return // 已有数据则不再请求
  loading.value = true
  try {
    const res = await articleService.get(id)
    if (res.success) article.value = res.data as any
  } finally {
    loading.value = false
  }
}

onMounted(fetchData)
</script>

<template>
  <div class="page">
    <el-card class="box">
      <el-skeleton v-if="loading" :rows="6" animated />
      <template v-else>
        <h1>{{ article?.title }}</h1>
        <div class="meta">作者ID: {{ article?.authorId }} · 发布时间: {{ article?.postTime }}</div>
        <el-divider />
        <div class="content" v-html="article?.content"></div>
      </template>
    </el-card>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  justify-content: center;
  padding: 16px;
}
.box {
  width: 100%;
  max-width: 960px;
}
.meta {
  color: #888;
  margin-bottom: 8px;
}
.content :deep(pre) {
  white-space: pre-wrap;
}
</style>
