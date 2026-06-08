'use client'

import { motion } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import yearsData from '@/data/years.json'
import studentsData from '@/data/students.json'
import CreateStudentCard from '@/components/Student/CreateStudentCard'
import EditYearCard from '@/components/Year/EditYearCard'
import type { CreateStudentFormData, Student, Year } from '@/types'

export default function YearPage() {
  const params = useParams()
  const router = useRouter()
  const yearId = params.year as string

  const [year, setYear] = useState<Year | undefined>(yearsData.find(y => y.id === yearId))
  const [students, setStudents] = useState<Student[]>(studentsData.filter(s => s.year === yearId) as Student[])
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isEditYearOpen, setIsEditYearOpen] = useState(false)

  // 在客户端加载后从 localStorage 读取数据
  useEffect(() => {
    // 从 localStorage 获取届别数据
    const storedYears = localStorage.getItem('years')
    if (storedYears) {
      try {
        const allYears = JSON.parse(storedYears) as Year[]
        const foundYear = allYears.find(y => y.id === yearId)
        if (foundYear) setYear(foundYear)
      } catch {
        setYear(yearsData.find(y => y.id === yearId))
      }
    }

    // 从 localStorage 获取学生数据
    const storedStudents = localStorage.getItem('students')
    if (storedStudents) {
      try {
        const allStudents = JSON.parse(storedStudents) as Student[]
        setStudents(allStudents.filter(s => s.year === yearId))
      } catch {
        setStudents(studentsData.filter(s => s.year === yearId) as Student[])
      }
    }
  }, [yearId])

  // 保存学生数据到 localStorage
  const saveStudentsToStorage = (updatedStudents: Student[]) => {
    const allStudents = localStorage.getItem('students')
    let existingStudents: Student[] = []
    
    if (allStudents) {
      try {
        existingStudents = JSON.parse(allStudents)
      } catch {
        existingStudents = []
      }
    }
    
    // 移除同ID的学生，然后添加更新后的学生
    const filtered = existingStudents.filter(s => s.year !== yearId)
    const newAllStudents = [...filtered, ...updatedStudents]
    
    localStorage.setItem('students', JSON.stringify(newAllStudents))
  }

  // 保存届别数据到 localStorage
  const saveYearToStorage = (updatedYear: Year) => {
    const allYears = localStorage.getItem('years')
    let existingYears: Year[] = []
    
    if (allYears) {
      try {
        existingYears = JSON.parse(allYears)
      } catch {
        existingYears = [...yearsData]
      }
    } else {
      existingYears = [...yearsData]
    }
    
    // 更新或添加届别
    const index = existingYears.findIndex(y => y.id === updatedYear.id)
    if (index >= 0) {
      existingYears[index] = updatedYear
    } else {
      existingYears.push(updatedYear)
    }
    
    localStorage.setItem('years', JSON.stringify(existingYears))
  }

  if (!year) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-200 to-green-100">
        <div className="text-center">
          <h1 className="text-2xl text-amber-800 mb-4">未找到该届别</h1>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-2 bg-amber-500 text-white rounded-full hover:bg-amber-600 transition"
          >
            返回记忆树
          </button>
        </div>
      </div>
    )
  }

  // 处理创建名片
  const handleCreateStudent = (data: CreateStudentFormData) => {
    const newStudent: Student = {
      id: `${data.year}-${Date.now()}`,
      year: data.year,
      name: data.name,
      avatar: data.avatar || '',
      className: data.className || '',
      message: data.message || '',
      memory: data.memory || '',
      createdAt: new Date().toISOString().split('T')[0]
    }
    const updatedStudents = [...students, newStudent]
    setStudents(updatedStudents)
    
    // 保存到 localStorage
    saveStudentsToStorage(updatedStudents)

    // 更新学生人数
    if (year) {
      const updatedYear = { ...year, studentCount: year.studentCount + 1 }
      setYear(updatedYear)
      saveYearToStorage(updatedYear)
    }

    console.log('创建新学生名片:', newStudent)
  }

  // 处理编辑届别信息
  const handleEditYear = (data: Year) => {
    setYear(data)
    // 保存到 localStorage
    saveYearToStorage(data)
    console.log('更新届别信息:', data)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-200 via-sky-100 to-green-100 py-8 px-4">
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* 返回按钮 */}
        <motion.button
          onClick={() => router.push('/')}
          className="mb-6 flex items-center gap-2 text-amber-700 hover:text-amber-800 transition"
          whileHover={{ x: -5 }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回记忆树
        </motion.button>

        {/* 届别信息卡片 */}
        <motion.div
          className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden mb-8"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* 头部背景 */}
          <div className="h-24 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 relative flex items-center justify-center">
            <h1 className="text-2xl md:text-3xl font-bold text-white drop-shadow-md">
              {year.name}
            </h1>
            {/* 编辑按钮 */}
            <button
              onClick={() => setIsEditYearOpen(true)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/30 rounded-full transition"
              title="编辑届别信息"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          </div>

          {/* 届别详情 */}
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-green-50 rounded-xl p-4">
                <span className="text-green-600 text-sm">班级信息</span>
                <p className="text-green-800 font-semibold mt-1">{year.classInfo || year.description}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4">
                <span className="text-blue-600 text-sm">班主任</span>
                <p className="text-blue-800 font-semibold mt-1">{year.headTeacher || '待填写'}</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-4">
                <span className="text-purple-600 text-sm">学生人数</span>
                <p className="text-purple-800 font-semibold mt-1">{students.length}人</p>
              </div>
              <div className="bg-amber-50 rounded-xl p-4">
                <span className="text-amber-600 text-sm">毕业年份</span>
                <p className="text-amber-800 font-semibold mt-1">{year.id}年</p>
              </div>
            </div>

            {/* 届别寄语 */}
            {year.message && (
              <motion.div
                className="mt-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="text-lg font-semibold text-emerald-700 mb-2">届别寄语</h3>
                <p className="text-gray-700 italic text-center">{year.message}</p>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* 创建名片入口 */}
        <motion.div
          className="mb-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <button
            onClick={() => setIsCreateOpen(true)}
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition transform hover:scale-105 flex items-center gap-2 mx-auto"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            创建我的名片
          </button>
          <p className="text-sm text-gray-500 mt-2">加入这一届，成为记忆树的一部分</p>
        </motion.div>

        {/* 学生名片墙 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-xl font-bold text-green-800 mb-4 text-center">
            学生名片墙
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {students.map((student, index) => (
              <motion.div
                key={student.id}
                className="bg-white/90 rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => router.push(`/student/${student.id}`)}
              >
                {/* 头像 */}
                <div className="pt-4 flex justify-center">
                  <div className="w-16 h-16 rounded-full border-2 border-green-200 shadow overflow-hidden bg-gradient-to-br from-green-100 to-emerald-100">
                    {student.avatar ? (
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">
                        👨‍🎓
                      </div>
                    )}
                  </div>
                </div>

                {/* 信息 */}
                <div className="p-3 text-center">
                  <h3 className="font-semibold text-gray-800">{student.name}</h3>
                  {student.className && (
                    <p className="text-xs text-blue-600 mt-1">{student.className}</p>
                  )}
                </div>

                {/* 底部装饰 */}
                <div className="h-2 bg-gradient-to-r from-green-300 to-emerald-300" />
              </motion.div>
            ))}
          </div>

          {/* 如果没有学生 */}
          {students.length === 0 && (
            <div className="text-center py-12 bg-white/50 rounded-xl">
              <p className="text-gray-500 mb-4">该届暂无学生数据</p>
              <button
                onClick={() => setIsCreateOpen(true)}
                className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                成为第一个创建名片的人
              </button>
            </div>
          )}
        </motion.div>

        {/* 底部返回按钮 */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <button
            onClick={() => router.push('/')}
            className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition transform hover:scale-105"
          >
            🌳 返回记忆树
          </button>
        </motion.div>
      </motion.div>

      {/* 创建名片弹窗 */}
      <CreateStudentCard
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreateStudent}
        years={yearsData.map(y => ({ id: y.id, name: y.name }))}
      />

      {/* 编辑届别弹窗 */}
      <EditYearCard
        year={year}
        isOpen={isEditYearOpen}
        onClose={() => setIsEditYearOpen(false)}
        onSave={handleEditYear}
      />
    </main>
  )
}