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

  const handleContactChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      contact: { ...prev.contact, [field]: value }
    }))
  }

  const handleSave = () => {
    onSave({
      ...formData,
      updatedAt: new Date().toISOString().split('T')[0]
    })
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
            className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {/* 头部 */}
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6 text-white">
              <h2 className="text-2xl font-bold">编辑我的名片</h2>
              <p className="text-sm mt-1 opacity-90">更新你的信息和成长记录</p>
            </div>

            {/* 表单内容 */}
            <div className="p-6 overflow-y-auto max-h-[70vh] space-y-6">
              {/* 基础信息 */}
              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-3">基础信息</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">姓名</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">昵称</label>
                    <input
                      type="text"
                      value={formData.nickname || ''}
                      onChange={(e) => handleInputChange('nickname', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">班级</label>
                    <input
                      type="text"
                      value={formData.class}
                      onChange={(e) => handleInputChange('class', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">当前城市</label>
                    <input
                      type="text"
                      value={formData.currentCity || ''}
                      onChange={(e) => handleInputChange('currentCity', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* 个人介绍 */}
              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-3">个人介绍</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">一句话介绍</label>
                    <input
                      type="text"
                      value={formData.intro}
                      onChange={(e) => handleInputChange('intro', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">兴趣爱好</label>
                    <input
                      type="text"
                      value={formData.hobbies || ''}
                      onChange={(e) => handleInputChange('hobbies', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">人生格言</label>
                    <input
                      type="text"
                      value={formData.motto || ''}
                      onChange={(e) => handleInputChange('motto', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* 与老K老师 */}
              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-3">与老K老师</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">给老K老师的话</label>
                    <textarea
                      value={formData.toTeacher || ''}
                      onChange={(e) => handleInputChange('toTeacher', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg min-h-[80px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">最难忘的一节生物课</label>
                    <textarea
                      value={formData.memorableClass || ''}
                      onChange={(e) => handleInputChange('memorableClass', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg min-h-[80px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">老K老师对我的影响</label>
                    <textarea
                      value={formData.teacherInfluence || ''}
                      onChange={(e) => handleInputChange('teacherInfluence', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg min-h-[60px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">想对未来学弟学妹说的话</label>
                    <textarea
                      value={formData.toFutureStudents || ''}
                      onChange={(e) => handleInputChange('toFutureStudents', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg min-h-[60px]"
                    />
                  </div>
                </div>
              </div>

              {/* 成长记录 */}
              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-3">成长记录</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">当前学校或职业</label>
                    <input
                      type="text"
                      value={formData.currentSchool || ''}
                      onChange={(e) => handleInputChange('currentSchool', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">梦想与目标</label>
                    <textarea
                      value={formData.dream || ''}
                      onChange={(e) => handleInputChange('dream', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg min-h-[80px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">未来想回来看这棵树时留给自己的话</label>
                    <textarea
                      value={formData.futureMessage || ''}
                      onChange={(e) => handleInputChange('futureMessage', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg min-h-[80px]"
                    />
                  </div>
                </div>
              </div>

              {/* 头像更换预留 */}
              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-3">头像</h3>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-2xl">
                    👨‍🎓
                  </div>
                  <button className="px-4 py-2 bg-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-300 transition">
                    更换头像（未来支持）
                  </button>
                </div>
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