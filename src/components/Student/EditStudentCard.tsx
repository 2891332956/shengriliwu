'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import type { Student } from '@/types'

interface EditStudentCardProps {
  student: Student
  isOpen: boolean
  onClose: () => void
  onSave: (data: Student) => void
}

export default function EditStudentCard({ student, isOpen, onClose, onSave }: EditStudentCardProps) {
  const [formData, setFormData] = useState<Student>(student)

  const handleInputChange = (field: keyof Student, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    onSave(formData)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* 背景遮罩 */}
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* 编辑卡片 */}
          <motion.div
            className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {/* 头部 */}
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6 text-white">
              <h2 className="text-2xl font-bold">编辑我的名片</h2>
              <p className="text-sm mt-1 opacity-90">更新你的回忆和故事</p>
            </div>

            {/* 表单内容 */}
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  姓名 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="请输入你的姓名"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  班级（选填）
                </label>
                <input
                  type="text"
                  value={formData.className || ''}
                  onChange={(e) => handleInputChange('className', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="例如：高三1班"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  头像（选填）
                </label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    {formData.avatar ? (
                      <img src={formData.avatar} alt="头像" className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    )}
                  </div>
                  <input
                    type="text"
                    value={formData.avatar || ''}
                    onChange={(e) => handleInputChange('avatar', e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="输入头像URL"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  给老K老师的话（选填）
                </label>
                <textarea
                  value={formData.message || ''}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent min-h-[120px]"
                  placeholder="写下你想对老K老师说的话..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  最难忘的一堂课（选填）
                </label>
                <textarea
                  value={formData.memory || ''}
                  onChange={(e) => handleInputChange('memory', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent min-h-[120px]"
                  placeholder="分享你最难忘的生物课..."
                />
              </div>
            </div>

            {/* 底部按钮 */}
            <div className="p-6 border-t flex justify-end gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2 text-gray-600 hover:text-gray-800 transition"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-medium hover:shadow-lg transition"
              >
                保存修改
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}