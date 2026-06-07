// 预留接口 - 数据库接口
// 当前版本使用本地JSON，此接口为后续升级预留

import { Student, Teacher } from '@/types'

export interface DatabaseService {
  // 学生相关
  getStudents(): Promise<Student[]>
  getStudentById(id: string): Promise<Student | null>
  getStudentsByYear(year: string): Promise<Student[]>
  addStudent(student: Omit<Student, 'id'>): Promise<Student>
  updateStudent(id: string, data: Partial<Student>): Promise<Student | null>
  deleteStudent(id: string): Promise<boolean>

  // 教师相关
  getTeacher(): Promise<Teacher>
  updateTeacher(data: Partial<Teacher>): Promise<Teacher>

  // 连接管理
  connect(): Promise<void>
  disconnect(): Promise<void>
  isConnected(): boolean
}

// 预留实现示例
export const databaseService: DatabaseService = {
  async getStudents(): Promise<Student[]> {
    // TODO: 从数据库获取学生列表
    console.log('Database not implemented')
    return []
  },

  async getStudentById(id: string): Promise<Student | null> {
    // TODO: 从数据库获取学生详情
    console.log('Database not implemented', id)
    return null
  },

  async getStudentsByYear(year: string): Promise<Student[]> {
    // TODO: 按年份获取学生
    console.log('Database not implemented', year)
    return []
  },

  async addStudent(student): Promise<Student> {
    // TODO: 添加学生
    console.log('Database not implemented', student)
    throw new Error('Not implemented')
  },

  async updateStudent(id, data): Promise<Student | null> {
    // TODO: 更新学生信息
    console.log('Database not implemented', id, data)
    return null
  },

  async deleteStudent(id): Promise<boolean> {
    // TODO: 删除学生
    console.log('Database not implemented', id)
    return false
  },

  async getTeacher(): Promise<Teacher> {
    // TODO: 获取教师信息
    console.log('Database not implemented')
    throw new Error('Not implemented')
  },

  async updateTeacher(data): Promise<Teacher> {
    // TODO: 更新教师信息
    console.log('Database not implemented', data)
    throw new Error('Not implemented')
  },

  async connect(): Promise<void> {
    // TODO: 连接数据库
    console.log('Database connect not implemented')
  },

  async disconnect(): Promise<void> {
    // TODO: 断开数据库连接
    console.log('Database disconnect not implemented')
  },

  isConnected(): boolean {
    return false
  }
}