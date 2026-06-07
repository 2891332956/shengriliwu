// 预留接口 - 登录系统
// 当前版本不实现，仅作为接口预留

export interface LoginCredentials {
  username: string
  password: string
}

export interface LoginResponse {
  success: boolean
  token?: string
  user?: {
    id: string
    name: string
    role: 'admin' | 'teacher' | 'student'
  }
  error?: string
}

export interface AuthService {
  login(credentials: LoginCredentials): Promise<LoginResponse>
  logout(): Promise<void>
  getCurrentUser(): Promise<LoginResponse['user'] | null>
  isAuthenticated(): boolean
}

// 预留实现示例
export const authService: AuthService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    // TODO: 实现登录逻辑
    console.log('Login not implemented', credentials)
    return { success: false, error: 'Not implemented' }
  },

  async logout(): Promise<void> {
    // TODO: 实现登出逻辑
    console.log('Logout not implemented')
  },

  async getCurrentUser() {
    // TODO: 获取当前用户
    return null
  },

  isAuthenticated() {
    // TODO: 检查是否已登录
    return false
  }
}