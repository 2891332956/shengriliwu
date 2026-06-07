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
          <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg bg-gray-100 flex items-center justify-center overflow-hidden">
            {student.avatar ? (
              <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-3xl">👨‍🎓</span>
            )}
          </div>
        </div>
      </div>

      {/* 基本信息 */}
      <div className="pt-14 pb-6 px-6 text-center">
        <h2 className="text-xl font-bold text-gray-800">{student.name}</h2>
        
        <div className="flex justify-center gap-2 mt-3">
          <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
            {student.year}届
          </span>
          {student.className && (
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
              {student.className}
            </span>
          )}
        </div>
      </div>

      {/* 详细信息 */}
      <div className="px-6 pb-6 space-y-4">
        {/* 给老K老师的话 */}
        {student.message && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl">
            <span className="text-sm font-medium text-green-700">给老K老师的话：</span>
            <p className="text-sm text-gray-600 mt-2">{student.message}</p>
          </div>
        )}

        {/* 最难忘的一堂课 */}
        {student.memory && (
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl">
            <span className="text-sm font-medium text-blue-700">最难忘的一堂课：</span>
            <p className="text-sm text-gray-600 mt-2">{student.memory}</p>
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