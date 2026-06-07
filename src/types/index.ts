// 学生数据类型 - 极简设计
export interface Student {
  id: string
  year: string        // 届别（必填）
  name: string        // 姓名（必填）
  avatar?: string     // 头像（选填）
  className?: string  // 班级（选填）
  message?: string    // 给老K老师的话（选填）
  memory?: string     // 最难忘的一堂课（选填）
  createdAt?: string
}

// 教师数据类型
export interface Teacher {
  name: string
  nickname?: string
  avatar: string
  title?: string
  subject?: string
  blessing?: string
  motto?: string
  description?: string
  teachingYears?: number
  specialty?: string
}

// 届别数据类型
export interface Year {
  id: string
  name: string
  studentCount: number
  description: string
  classInfo?: string
  headTeacher?: string
  message?: string
}

// 创建名片表单数据 - 极简设计
export interface CreateStudentFormData {
  year: string        // 届别（必填）
  name: string        // 姓名（必填）
  avatar?: string     // 头像（选填）
  className?: string  // 班级（选填）
  message?: string    // 给老K老师的话（选填）
  memory?: string     // 最难忘的一堂课（选填）
}