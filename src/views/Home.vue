<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  articleService,
  type ArticleBriefVo,
  type ArticleQueryPageDto,
  type PageResult,
} from '@/services/article'

const router = useRouter()

const loading = ref(false)
const query = ref<ArticleQueryPageDto>({ pageNumber: 1, pageSize: 10 })
const dateRange = ref<[string, string] | null>(null)
const page = ref<PageResult<ArticleBriefVo>>({
  records: [],
  currentPage: 1,
  totalPage: 1,
  totalRow: 0,
})

const fetchData = async () => {
  // sync dateRange into query before request
  if (dateRange.value && dateRange.value.length === 2) {
    query.value.postStart = dateRange.value[0]
    query.value.postEnd = dateRange.value[1]
  } else {
    // ensure fields are cleared when no range selected
    delete (query.value as any).postStart
    delete (query.value as any).postEnd
  }

  loading.value = true
  try {
    const res = await articleService.query(query.value)
    if (res.success) {
      page.value = res.data as any
    }
  } finally {
    loading.value = false
  }
}

onMounted(fetchData)
</script>

<template>
  <div class="page">
    <el-card class="box">
      <div class="toolbar">
        <el-input
          v-model="query.title"
          clearable
          placeholder="标题关键词"
          style="max-width: 240px"
        />
        <el-date-picker
          v-model="dateRange"
          end-placeholder="结束时间"
          range-separator="至"
          start-placeholder="开始时间"
          style="margin-left: 8px"
          type="datetimerange"
          value-format="YYYY-MM-DD HH:mm:ss"
        />
        <el-button
          style="margin-left: 8px"
          type="primary"
          @click="
            () => {
              query.pageNumber = 1
              fetchData()
            }
          "
          >搜索</el-button
        >
      </div>

      <el-skeleton v-if="loading" :rows="4" animated />
      <el-empty v-else-if="page.records.length === 0" description="暂无文章" />
      <div v-else class="list">
        <el-card
          v-for="a in page.records"
          :key="a.id"
          class="item"
          shadow="hover"
          @click="router.push(`/article/${a.id}`)"
        >
          <div class="title">{{ a.title }}</div>
          <div class="meta">
            作者ID: {{ a.authorId }} · 发布时间: {{ a.postTime }} · 浏览: {{ a.views ?? 0 }}
          </div>
          <div v-if="a.primary" class="primary">{{ a.primary }}</div>
        </el-card>
      </div>
      <div class="pager">
        <el-pagination
          :current-page="query.pageNumber || 1"
          :page-size="query.pageSize || 10"
          :total="page.totalRow"
          background
          layout="prev, pager, next"
          @current-change="
            (p: number) => {
              query.pageNumber = p
              fetchData()
            }
          "
        />
      </div>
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
.toolbar {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}
.list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
.item {
  cursor: pointer;
}
.title {
  font-weight: 600;
  font-size: 16px;
}
.meta {
  color: #888;
  margin-top: 6px;
  font-size: 12px;
}
.primary {
  margin-top: 8px;
  color: #333;
}
.pager {
  display: flex;
  justify-content: center;
  margin-top: 12px;
}
</style>
