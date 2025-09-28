import { http, type ApiResp } from './http'

export interface UserLoginDto { account: string; password: string }
export interface UserLoginVo { token: string }
export interface UserRegisterDto { username: string; email: string; password: string }
export interface UserRegisterVo { id: number; token: string; account: string; username: string; email: string }

export const userService = {
  login: (dto: UserLoginDto) => http.post<UserLoginVo>('/user/login', dto),
  register: (dto: UserRegisterDto) => http.post<UserRegisterVo>('/user/register', dto),
  me: () => http.get('/user/'),
}
