// 学生数据类型
export interface StudentContact {
  email?: string
  phone?: string
  wechat?: string
  hidden?: boolean
}

export interface Student {
  id: string
  year: string
  name: string
  nickname?: string
  avatar: string
  intro: string
  hobbies?: string
  class: string
  contact?: StudentContact
  currentCity?: string
  motto?: string
  
  // 与老师相关内容
  toTeacher?: string
  memorableClass?: string
  teacherInfluence?: string
  toFutureStudents?: string
  
  // 成长记录
  currentSchool?: string
  dream?: string
  futureMessage?: string
  
  photos?: string[]
  createdAt?: string
  updatedAt?: string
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

// 创建名片表单数据
export interface CreateStudentFormData {
  year: string
  name: string
  nickname?: string
  avatar?: string
  intro: string
  hobbies?: string
  class: string
  contact?: StudentContact
  currentCity?: string
  motto?: string
  toTeacher?: string
  memorableClass?: string
  teacherInfluence?: string
  toFutureStudents?: string
  currentSchool?: string
  dream?: string
  futureMessage?: string
}