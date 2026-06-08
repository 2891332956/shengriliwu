'use client'

import { motion } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import studentsData from '@/data/students.json'
import yearsData from '@/data/years.json'
import EditStudentCard from '@/components/Student/EditStudentCard'
import type { Student } from '@/types'

export default function StudentPage() {
  const params = useParams()
  const router = useRouter()
  const studentId = params.id as string
  
  const [student, setStudent] = useState<Student | undefined>(studentsData.find(s => s.id === studentId))
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [year, setYear] = useState<typeof yearsData[0] | undefined>(yearsData.find(y => y.id === student?.year))

  // 在客户端加载后从 localStorage 读取数据
  useEffect(() => {
    // 从 localStorage 获取学生数据
    const storedStudents = localStorage.getItem('students')
    if (storedStudents) {
      try {
        const allStudents = JSON.parse(storedStudents) as Student[]
        const foundStudent = allStudents.find(s => s.id === studentId)
        if (foundStudent) {
          setStudent(foundStudent)
          // 更新届别信息
          const storedYears = localStorage.getItem('years')
          if (storedYears) {
            try {
              const allYears = JSON.parse(storedYears)
              const foundYear = allYears.find((y: { id: string }) => y.id === foundStudent.year)
              if (foundYear) setYear(foundYear)
            } catch {
              setYear(yearsData.find(y => y.id === foundStudent.year))
            }
          } else {
            setYear(yearsData.find(y => y.id === foundStudent.year))
          }
        }
      } catch {
        setStudent(studentsData.find(s => s.id === studentId))
      }
    }
  }, [studentId])

  if (!student) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-200 to-green-100">
        <div className="text-center">
          <h1 className="text-2xl text-amber-800 mb-4">未找到该学生</h1>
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

  // 处理编辑保存
  const handleSave = (data: Student) => {
    const updatedStudent: Student = {
      id: data.id,
      year: data.year,
      name: data.name,
      avatar: data.avatar || '',
      className: data.className || '',
      message: data.message || '',
      memory: data.memory || '',
      createdAt: data.createdAt || ''
    }
    setStudent(updatedStudent)
    
    // 保存到 localStorage
    const stored = localStorage.getItem('students')
    let allStudents: Student[] = []
    if (stored) {
      try {
        allStudents = JSON.parse(stored)
      } catch {
        allStudents = [...studentsData]
      }
    } else {
      allStudents = [...studentsData]
    }
    
    // 更新学生数据
    const index = allStudents.findIndex(s => s.id === data.id)
    if (index >= 0) {
      allStudents[index] = updatedStudent
    }
    
    localStorage.setItem('students', JSON.stringify(allStudents))
    console.log('更新学生名片:', updatedStudent)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-200 via-sky-100 to-green-100 py-8 px-4">
      <motion.div
        className="max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* 返回按钮 */}
        <motion.button
          onClick={() => router.push(`/year/${student.year}`)}
          className="mb-6 flex items-center gap-2 text-amber-700 hover:text-amber-800 transition"
          whileHover={{ x: -5 }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回{year?.name || '届别页面'}
        </motion.button>

        {/* 学生卡片 */}
        <motion.div
          className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* 头部背景 */}
          <div className="h-32 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 relative">
            <div className="absolute inset-0 opacity-30">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <circle cx="20" cy="20" r="30" fill="white" opacity="0.3" />
                <circle cx="80" cy="80" r="40" fill="white" opacity="0.2" />
              </svg>
            </div>
          </div>

          {/* 头像 */}
          <div className="flex justify-center -mt-16 relative z-10">
            <motion.div
              className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gradient-to-br from-green-100 to-emerald-100"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
            >
              {student.avatar ? (
                <img
                  src={student.avatar}
                  alt={student.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl">
                  👨‍🎓
                </div>
              )}
            </motion.div>
          </div>

          {/* 基本信息 */}
          <div className="text-center pt-4 px-6">
            <motion.h1
              className="text-2xl font-bold text-gray-800"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {student.name}
            </motion.h1>
            
            <motion.div
              className="mt-3 flex justify-center flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
            >
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                {student.year}届
              </span>
              {student.className && (
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                  {student.className}
                </span>
              )}
            </motion.div>
          </div>

          {/* 详细内容 */}
          <div className="p-6 space-y-6">
            {/* 给老K老师的话 */}
            {student.message && (
              <motion.div
                className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <h3 className="text-lg font-semibold text-green-800 mb-3 flex items-center gap-2">
                  <span>💌</span> 给老K老师的话
                </h3>
                <p className="text-gray-700 leading-relaxed">{student.message}</p>
              </motion.div>
            )}

            {/* 最难忘的一堂课 */}
            {student.memory && (
              <motion.div
                className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-5"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                <h3 className="text-lg font-semibold text-blue-800 mb-3 flex items-center gap-2">
                  <span>🔬</span> 最难忘的一堂课
                </h3>
                <p className="text-gray-700 leading-relaxed">{student.memory}</p>
              </motion.div>
            )}

            {/* 编辑按钮 */}
            <motion.div
              className="pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              <button
                onClick={() => setIsEditOpen(true)}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition transform hover:scale-[1.02]"
              >
                ✏️ 编辑我的名片
              </button>
            </motion.div>
          </div>

          {/* 底部装饰 */}
          <div className="h-4 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400" />
        </motion.div>

        {/* 返回按钮 */}
        <motion.div
          className="mt-6 text-center flex justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <button
            onClick={() => router.push(`/year/${student.year}`)}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition transform hover:scale-105"
          >
            返回届别页面
          </button>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition transform hover:scale-105"
          >
            🌳 返回记忆树
          </button>
        </motion.div>
      </motion.div>

      {/* 编辑弹窗 */}
      <EditStudentCard
        student={student}
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSave={handleSave}
      />
    </main>
  )
}