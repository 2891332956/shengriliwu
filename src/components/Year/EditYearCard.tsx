'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import type { Year } from '@/types'

interface EditYearCardProps {
  year: Year
  isOpen: boolean
  onClose: () => void
  onSave: (data: Year) => void
}

export default function EditYearCard({ year, isOpen, onClose, onSave }: EditYearCardProps) {
  const [formData, setFormData] = useState<Year>({ ...year })

  const handleInputChange = (field: keyof Year, value: string | number) => {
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
            className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {/* 头部 */}
            <div className="bg-gradient-to-r from-teal-500 to-green-500 p-6 text-white">
              <h2 className="text-2xl font-bold">编辑届别信息</h2>
              <p className="text-sm mt-1 opacity-90">修改 {year.name} 的详细信息</p>
            </div>

            {/* 表单内容 */}
            <div className="p-6 overflow-y-auto max-h-[70vh] space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">届别名称</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="例如：2025届"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">毕业年份</label>
                  <input
                    type="text"
                    value={formData.id}
                    onChange={(e) => handleInputChange('id', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="例如：2025"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">班级信息</label>
                  <input
                    type="text"
                    value={formData.classInfo || ''}
                    onChange={(e) => handleInputChange('classInfo', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="例如：高三1班"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">班主任</label>
                  <input
                    type="text"
                    value={formData.headTeacher || ''}
                    onChange={(e) => handleInputChange('headTeacher', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="班主任姓名"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学生人数</label>
                <input
                  type="number"
                  value={formData.studentCount}
                  onChange={(e) => handleInputChange('studentCount', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="学生人数"
                  min={0}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">描述</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="简短描述"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">届别寄语</label>
                <textarea
                  value={formData.message || ''}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[100px]"
                  placeholder="写下对本届学生的寄语..."
                />
              </div>
            </div>

            {/* 底部按钮 */}
            <div className="p-6 border-t flex justify-between">
              <button
                onClick={onClose}
                className="px-6 py-2 text-gray-600 hover:text-gray-800 transition"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-gradient-to-r from-teal-500 to-green-500 text-white rounded-lg font-medium hover:shadow-lg transition"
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