import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 15000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `${token}`
  }
  return config
})

export interface ApiResp<T = any> {
  success: boolean
  message: string | null
  code: string
  data: T
}

export interface PageResult<T> {
  records: T[]
  currentPage: number
  totalPage: number
  totalRow: number
}

export const http = {
  get: async <T>(url: string, params?: any) => {
    const { data } = await api.get<ApiResp<T>>(url, { params })
    return data
  },
  getPage: async <T>(url: string, params?: any) => {
    const { data } = await api.get<ApiResp<PageResult<T>>>(url, { params })
    return data
  },
  post: async <T>(url: string, body?: any, nullable = false) => {
    const headers: Record<string, string> = {}
    if (nullable) headers['Content-Type'] = 'application/nullable+json'
    const { data } = await api.post<ApiResp<T>>(url, body, { headers })
    return data
  },
  put: async <T>(url: string, body?: any, nullable = false) => {
    const headers: Record<string, string> = {}
    if (nullable) headers['Content-Type'] = 'application/nullable+json'
    const { data } = await api.put<ApiResp<T>>(url, body, { headers })
    return data
  },
  patch: async <T>(url: string, body?: any, nullable = false) => {
    const headers: Record<string, string> = {}
    if (nullable) headers['Content-Type'] = 'application/nullable+json'
    const { data } = await api.patch<ApiResp<T>>(url, body, { headers })
    return data
  },
  delete: async <T>(url: string, body?: any) => {
    const { data } = await api.delete<ApiResp<T>>(url, { data: body })
    return data
  },
}
