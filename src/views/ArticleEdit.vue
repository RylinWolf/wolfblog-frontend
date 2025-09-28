<script lang="ts" setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { articleService } from '@/services/article.ts'

const route = useRoute()
const router = useRouter()
const id = route.params.id as string | undefined
const isEdit = !!id

const form = ref({
  title: '',
  primary: '',
  content: '',
  partitionId: undefined as number | undefined,
  visibility: 0,
  tags: [] as string[],
  comUseTags: [] as number[],
})

const submitting = ref(false)

const submit = async () => {
  if (!form.value.title?.trim() || !form.value.content?.trim()) {
    ElMessage.error('请填写标题和内容')
    return
  }
  if (submitting.value) return
  submitting.value = true
  try {
    const payload: any = { ...form.value }
    let resp
    if (isEdit) {
      resp = await articleService.update({ id: Number(id), ...payload })
    } else {
      resp = await articleService.post(payload)
    }
    if (resp.success) {
      const saved = resp.data as any
      const articleId = saved?.id ?? (isEdit ? Number(id) : undefined)
      ElMessage.success(isEdit ? '保存成功' : '发布成功')
      if (articleId) {
        // 直接使用后端返回结果，避免再次发起 GET
        await router.replace({ path: `/article/${articleId}`, state: { article: saved } })
      } else {
        router.back()
      }
    } else {
      ElMessage.error(resp.message || '操作失败')
    }
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="page">
    <el-card class="box">
      <h2>{{ isEdit ? '编辑文章' : '发布文章' }}</h2>
      <el-form :model="form" label-width="90">
        <el-form-item label="标题"
          ><el-input v-model="form.title" maxlength="20" show-word-limit
        /></el-form-item>
        <el-form-item label="摘要"
          ><el-input v-model="form.primary" maxlength="200" show-word-limit type="textarea"
        /></el-form-item>
        <el-form-item label="内容"
          ><el-input v-model="form.content" :rows="10" type="textarea"
        /></el-form-item>
        <el-form-item label="可见性">
          <el-select v-model="form.visibility" style="width: 140px">
            <el-option :value="0" label="公开" />
            <el-option :value="1" label="私密" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submit">{{ isEdit ? '保存' : '发布' }}</el-button>
        </el-form-item>
      </el-form>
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
</style>
