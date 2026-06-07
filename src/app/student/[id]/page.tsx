'use client'

import { motion } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import studentsData from '@/data/students.json'
import yearsData from '@/data/years.json'
import EditStudentCard from '@/components/Student/EditStudentCard'
import type { Student } from '@/types'

export default function StudentPage() {
  const params = useParams()
  const router = useRouter()
  const studentId = params.id as string
  
  const initialStudent = studentsData.find(s => s.id === studentId)
  const [student, setStudent] = useState(initialStudent)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const year = yearsData.find(y => y.id === student?.year)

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
    setStudent(data as any)
    // 未来版本：调用 API 更新数据库
    console.log('更新学生名片:', data)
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
            {student.nickname && (
              <motion.p
                className="text-green-600 text-sm mt-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
              >
                {student.nickname}
              </motion.p>
            )}
            <motion.p
              className="text-gray-500 text-sm mt-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {student.intro}
            </motion.p>
            <motion.div
              className="mt-3 flex justify-center flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
            >
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                {student.year}届
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                {student.class}
              </span>
              {student.currentCity && (
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                  📍 {student.currentCity}
                </span>
              )}
            </motion.div>
          </div>

          {/* 详细内容 */}
          <div className="p-6 space-y-6">
            {/* 个人介绍 */}
            {(student.hobbies || student.motto) && (
              <motion.div
                className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <h3 className="text-lg font-semibold text-purple-800 mb-3 flex items-center gap-2">
                  <span>✨</span> 个人介绍
                </h3>
                {student.hobbies && (
                  <div className="mb-3">
                    <span className="text-sm text-gray-500">兴趣爱好：</span>
                    <p className="text-gray-700">{student.hobbies}</p>
                  </div>
                )}
                {student.motto && (
                  <div className="mt-3">
                    <span className="text-sm text-gray-500">人生格言：</span>
                    <p className="text-purple-700 italic text-center text-lg mt-2">"{student.motto}"</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* 与老K老师 */}
            {(student.toTeacher || student.memorableClass || student.teacherInfluence || student.toFutureStudents) && (
              <motion.div
                className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-5"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                <h3 className="text-lg font-semibold text-green-800 mb-3 flex items-center gap-2">
                  <span>🌱</span> 与老K老师
                </h3>
                
                {student.toTeacher && (
                  <div className="mb-4">
                    <span className="text-sm font-medium text-green-700">💌 给老K老师的话</span>
                    <p className="text-gray-700 mt-1 leading-relaxed">{student.toTeacher}</p>
                  </div>
                )}
                
                {student.memorableClass && (
                  <div className="mb-4">
                    <span className="text-sm font-medium text-green-700">🔬 最难忘的一节生物课</span>
                    <p className="text-gray-700 mt-1 leading-relaxed">{student.memorableClass}</p>
                  </div>
                )}
                
                {student.teacherInfluence && (
                  <div className="mb-4">
                    <span className="text-sm font-medium text-green-700">💫 老K老师对我的影响</span>
                    <p className="text-gray-700 mt-1 leading-relaxed">{student.teacherInfluence}</p>
                  </div>
                )}
                
                {student.toFutureStudents && (
                  <div>
                    <span className="text-sm font-medium text-green-700">🎓 想对未来学弟学妹说的话</span>
                    <p className="text-gray-700 mt-1 leading-relaxed">{student.toFutureStudents}</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* 成长记录 */}
            {(student.currentSchool || student.dream || student.futureMessage) && (
              <motion.div
                className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
              >
                <h3 className="text-lg font-semibold text-amber-800 mb-3 flex items-center gap-2">
                  <span>🚀</span> 成长记录
                </h3>
                
                {student.currentSchool && (
                  <div className="mb-4">
                    <span className="text-sm font-medium text-amber-700">🏫 当前学校/职业</span>
                    <p className="text-gray-700 mt-1">{student.currentSchool}</p>
                  </div>
                )}
                
                {student.dream && (
                  <div className="mb-4">
                    <span className="text-sm font-medium text-amber-700">🌟 梦想与目标</span>
                    <p className="text-gray-700 mt-1 leading-relaxed">{student.dream}</p>
                  </div>
                )}
                
                {student.futureMessage && (
                  <div>
                    <span className="text-sm font-medium text-amber-700">🌳 未来想回来看这棵树时留给自己的话</span>
                    <p className="text-gray-700 mt-1 leading-relaxed italic">{student.futureMessage}</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* 照片展示区域 - 预留 */}
            {student.photos && student.photos.length > 0 && (
              <motion.div
                className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <h3 className="text-lg font-semibold text-rose-800 mb-3 flex items-center gap-2">
                  <span>📸</span> 照片展示
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {student.photos.map((photo, index) => (
                    <div key={index} className="rounded-xl overflow-hidden shadow">
                      <img src={photo} alt={`照片${index + 1}`} className="w-full h-32 object-cover" />
                    </div>
                  ))}
                </div>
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