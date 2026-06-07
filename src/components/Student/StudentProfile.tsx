'use client'

import { motion } from 'framer-motion'
import type { Student } from '@/types'

interface StudentProfileProps {
  student: Student
  onEdit?: () => void
}

export default function StudentProfile({ student, onEdit }: StudentProfileProps) {
  return (
    <motion.div
      className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* 头部 */}
      <div className="bg-gradient-to-r from-green-400 to-emerald-400 h-20 relative">
        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg bg-gray-100 flex items-center justify-center text-3xl">
            👨‍🎓
          </div>
        </div>
      </div>

      {/* 基本信息 */}
      <div className="pt-14 pb-6 px-6 text-center">
        <h2 className="text-xl font-bold text-gray-800">{student.name}</h2>
        {student.nickname && (
          <p className="text-green-600 text-sm">{student.nickname}</p>
        )}
        <p className="text-gray-500 text-sm mt-1">{student.intro}</p>
        
        <div className="flex justify-center gap-2 mt-3">
          <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
            {student.year}届
          </span>
          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
            {student.class}
          </span>
          {student.currentCity && (
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
              {student.currentCity}
            </span>
          )}
        </div>
      </div>

      {/* 详细信息 */}
      <div className="px-6 pb-6 space-y-4">
        {/* 个人介绍 */}
        {student.hobbies && (
          <div className="bg-gray-50 p-3 rounded-xl">
            <span className="text-sm font-medium text-gray-700">兴趣爱好：</span>
            <p className="text-sm text-gray-600 mt-1">{student.hobbies}</p>
          </div>
        )}

        {student.motto && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-3 rounded-xl">
            <span className="text-sm font-medium text-purple-700">人生格言：</span>
            <p className="text-sm text-purple-600 mt-1 italic">"{student.motto}"</p>
          </div>
        )}

        {/* 与老K老师 */}
        {student.toTeacher && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-xl">
            <span className="text-sm font-medium text-green-700">给老K老师的话：</span>
            <p className="text-sm text-gray-600 mt-1">{student.toTeacher}</p>
          </div>
        )}

        {student.memorableClass && (
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-3 rounded-xl">
            <span className="text-sm font-medium text-blue-700">最难忘的一节生物课：</span>
            <p className="text-sm text-gray-600 mt-1">{student.memorableClass}</p>
          </div>
        )}

        {/* 成长记录 */}
        {student.currentSchool && (
          <div className="bg-gray-50 p-3 rounded-xl">
            <span className="text-sm font-medium text-gray-700">当前学校/职业：</span>
            <p className="text-sm text-gray-600 mt-1">{student.currentSchool}</p>
          </div>
        )}

        {student.dream && (
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-3 rounded-xl">
            <span className="text-sm font-medium text-amber-700">梦想与目标：</span>
            <p className="text-sm text-gray-600 mt-1">{student.dream}</p>
          </div>
        )}
      </div>

      {/* 编辑按钮 */}
      {onEdit && (
        <div className="px-6 pb-6">
          <button
            onClick={onEdit}
            className="w-full py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-medium hover:shadow-lg transition"
          >
            编辑名片
          </button>
        </div>
      )}
    </motion.div>
  )
}