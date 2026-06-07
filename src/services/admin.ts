// 预留接口 - 管理员接口
// 当前版本不实现，仅作为接口预留

export interface AdminService {
  // 用户管理
  getAllUsers(): Promise<AdminUser[]>
  updateUserStatus(userId: string, status: 'active' | 'inactive'): Promise<boolean>
  deleteUser(userId: string): Promise<boolean>

  // 内容管理
  approveContent(contentId: string): Promise<boolean>
  rejectContent(contentId: string, reason: string): Promise<boolean>
  getPendingContent(): Promise<PendingContent[]>

  // 统计数据
  getStatistics(): Promise<Statistics>
}

export interface AdminUser {
  id: string
  name: string
  email: string
  role: 'admin' | 'teacher' | 'student'
  status: 'active' | 'inactive'
  createdAt: string
}

export interface PendingContent {
  id: string
  type: 'message' | 'photo' | 'comment'
  content: string
  submittedBy: string
  submittedAt: string
}

export interface Statistics {
  totalStudents: number
  totalTeachers: number
  totalMessages: number
  totalPhotos: number
}

// 预留实现示例
export const adminService: AdminService = {
  async getAllUsers(): Promise<AdminUser[]> {
    // TODO: 获取所有用户
    console.log('Admin service not implemented')
    return []
  },

  async updateUserStatus(userId, status): Promise<boolean> {
    // TODO: 更新用户状态
    console.log('Admin service not implemented', userId, status)
    return false
  },

  async deleteUser(userId): Promise<boolean> {
    // TODO: 删除用户
    console.log('Admin service not implemented', userId)
    return false
  },

  async approveContent(contentId): Promise<boolean> {
    // TODO: 批准内容
    console.log('Admin service not implemented', contentId)
    return false
  },

  async rejectContent(contentId, reason): Promise<boolean> {
    // TODO: 拒绝内容
    console.log('Admin service not implemented', contentId, reason)
    return false
  },

  async getPendingContent(): Promise<PendingContent[]> {
    // TODO: 获取待审核内容
    console.log('Admin service not implemented')
    return []
  },

  async getStatistics(): Promise<Statistics> {
    // TODO: 获取统计数据
    console.log('Admin service not implemented')
    return {
      totalStudents: 0,
      totalTeachers: 0,
      totalMessages: 0,
      totalPhotos: 0
    }
  }
}