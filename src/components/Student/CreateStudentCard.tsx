'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import type { CreateStudentFormData } from '@/types'

interface CreateStudentCardProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CreateStudentFormData) => void
  years: Array<{ id: string; name: string }>
}

export default function CreateStudentCard({ isOpen, onClose, onSubmit, years }: CreateStudentCardProps) {
  const [formData, setFormData] = useState<CreateStudentFormData>({
    year: '',
    name: '',
    avatar: '',
    className: '',
    message: '',
    memory: ''
  })

  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 2

  const handleInputChange = (field: keyof CreateStudentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.year) {
      alert('请填写必填信息：姓名和届别')
      return
    }
    onSubmit(formData)
    onClose()
    // 重置表单
    setFormData({
      year: '',
      name: '',
      avatar: '',
      className: '',
      message: '',
      memory: ''
    })
    setCurrentStep(1)
  }

  const nextStep = () => {
    if (currentStep === 1 && (!formData.name.trim() || !formData.year)) {
      alert('请填写必填信息：姓名和届别')
      return
    }
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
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

          {/* 表单卡片 */}
          <motion.div
            className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {/* 头部 */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6 text-white">
              <h2 className="text-2xl font-bold">创建我的名片</h2>
              <p className="text-sm mt-1 opacity-90">加入记忆树，成为老K老师的一部分</p>
              
              {/* 步骤指示器 */}
              <div className="flex gap-2 mt-4">
                <div
                  className={`flex-1 text-center py-2 rounded-lg text-sm transition ${
                    currentStep === 1
                      ? 'bg-white/30 font-semibold'
                      : 'bg-white/20'
                  }`}
                >
                  基本信息
                </div>
                <div
                  className={`flex-1 text-center py-2 rounded-lg text-sm transition ${
                    currentStep === 2
                      ? 'bg-white/30 font-semibold'
                      : 'bg-white/10'
                  }`}
                >
                  回忆分享
                </div>
              </div>
            </div>

            {/* 表单内容 */}
            <div className="p-6">
              {/* 步骤1: 基本信息 */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      选择届别 <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.year}
                      onChange={(e) => handleInputChange('year', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    >
                      <option value="">请选择届别</option>
                      {years.map(year => (
                        <option key={year.id} value={year.id}>
                          {year.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      姓名 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                      value={formData.className}
                      onChange={(e) => handleInputChange('className', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                      <div>
                        <p className="text-xs text-gray-500 mb-2">未来版本将支持上传头像</p>
                        <input
                          type="text"
                          value={formData.avatar}
                          onChange={(e) => handleInputChange('avatar', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          placeholder="输入头像URL"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* 步骤2: 回忆分享 */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      给老K老师的话（选填）
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[120px]"
                      placeholder="写下你想对老K老师说的话..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      最难忘的一堂课（选填）
                    </label>
                    <textarea
                      value={formData.memory}
                      onChange={(e) => handleInputChange('memory', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[120px]"
                      placeholder="分享你最难忘的生物课..."
                    />
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-sm text-green-700 text-center">
                      ✨ 完成！你的名片将成为这棵记忆树的一部分
                    </p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* 底部按钮 */}
            <div className="p-6 border-t flex justify-between">
              <button
                onClick={currentStep === 1 ? onClose : prevStep}
                className="px-6 py-2 text-gray-600 hover:text-gray-800 transition"
              >
                {currentStep === 1 ? '取消' : '上一步'}
              </button>
              
              <div className="flex gap-3">
                {currentStep < totalSteps ? (
                  <button
                    onClick={nextStep}
                    className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition"
                  >
                    下一步
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition"
                  >
                    创建名片
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}