import { http, type PageResult } from './http'

export interface PageDto {
  pageNumber?: number
  pageSize?: number
}
export interface OrderField {
  field: string
  isAsc?: boolean
  missing?: string
}

export interface ArticleDto {
  title: string
  primary?: string
  content: string
  partitionId?: number
  visibility: number
  tags?: string[]
  comUseTags?: number[]
}

export interface ArticleUpdateDto extends ArticleDto {
  id: number
}

export interface ArticleBriefVo {
  id: number
  title: string
  primary?: string | null
  authorId: number
  postTime: string
  views?: number
}

export interface ArticleVo extends ArticleBriefVo {
  content?: string
  partitionId?: number | null
  tags?: string[]
  comUseTags?: number[]
  visibility?: number
}

export interface ArticleQueryPageDto extends PageDto {
  id?: number | null
  title?: string | null
  content?: string | null
  authorId?: number | null
  partitionId?: number | null
  postStart?: string | null
  postEnd?: string | null
  highlight?: boolean
  sort?: OrderField[]
}

export const articleService = {
  query: (dto: ArticleQueryPageDto) =>
    http.post<PageResult<ArticleBriefVo>>('/article/query', dto, true),
  get: (id: number) => http.get<ArticleVo>(`/article/${id}`),
  post: (dto: ArticleDto) => http.post<ArticleVo>('/article', dto),
  update: (dto: ArticleUpdateDto) => http.patch<ArticleVo>(`/article`, dto, true),
}
