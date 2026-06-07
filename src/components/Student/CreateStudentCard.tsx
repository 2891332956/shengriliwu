'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import type { CreateStudentFormData } from '@/types'

interface CreateStudentCardProps {
  yearId: string
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CreateStudentFormData) => void
}

export default function CreateStudentCard({ yearId, isOpen, onClose, onSubmit }: CreateStudentCardProps) {
  const [formData, setFormData] = useState<CreateStudentFormData>({
    year: yearId,
    name: '',
    nickname: '',
    intro: '',
    hobbies: '',
    class: '',
    currentCity: '',
    motto: '',
    toTeacher: '',
    memorableClass: '',
    teacherInfluence: '',
    toFutureStudents: '',
    currentSchool: '',
    dream: '',
    futureMessage: '',
    contact: {
      email: '',
      phone: '',
      wechat: '',
      hidden: true
    }
  })

  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 4

  const handleInputChange = (field: keyof CreateStudentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleContactChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      contact: { ...prev.contact, [field]: value }
    }))
  }

  const handleSubmit = () => {
    onSubmit(formData)
    onClose()
    // 重置表单
    setFormData({
      year: yearId,
      name: '',
      nickname: '',
      intro: '',
      hobbies: '',
      class: '',
      currentCity: '',
      motto: '',
      toTeacher: '',
      memorableClass: '',
      teacherInfluence: '',
      toFutureStudents: '',
      currentSchool: '',
      dream: '',
      futureMessage: '',
      contact: {
        email: '',
        phone: '',
        wechat: '',
        hidden: true
      }
    })
    setCurrentStep(1)
  }

  const nextStep = () => {
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const stepTitles = ['基础信息', '个人介绍', '与老K老师', '成长记录']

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
            className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {/* 头部 */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6 text-white">
              <h2 className="text-2xl font-bold">创建我的名片</h2>
              <p className="text-sm mt-1 opacity-90">加入 {yearId}届，成为记忆树的一部分</p>
              
              {/* 步骤指示器 */}
              <div className="flex gap-2 mt-4">
                {stepTitles.map((title, index) => (
                  <div
                    key={index}
                    className={`flex-1 text-center py-2 rounded-lg text-sm transition ${
                      currentStep === index + 1
                        ? 'bg-white/30 font-semibold'
                        : currentStep > index + 1
                        ? 'bg-white/20'
                        : 'bg-white/10'
                    }`}
                  >
                    {title}
                  </div>
                ))}
              </div>
            </div>

            {/* 表单内容 */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {/* 步骤1: 基础信息 */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        姓名 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="请输入姓名"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        昵称（可选）
                      </label>
                      <input
                        type="text"
                        value={formData.nickname}
                        onChange={(e) => handleInputChange('nickname', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="同学们怎么称呼你"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      班级 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.class}
                      onChange={(e) => handleInputChange('class', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="例如：高三1班"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      当前城市（可选）
                    </label>
                    <input
                      type="text"
                      value={formData.currentCity}
                      onChange={(e) => handleInputChange('currentCity', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="你现在在哪个城市"
                    />
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      联系方式（可选，可设置隐藏）
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      <input
                        type="email"
                        value={formData.contact?.email}
                        onChange={(e) => handleContactChange('email', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        placeholder="邮箱"
                      />
                      <input
                        type="text"
                        value={formData.contact?.phone}
                        onChange={(e) => handleContactChange('phone', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        placeholder="电话"
                      />
                      <input
                        type="text"
                        value={formData.contact?.wechat}
                        onChange={(e) => handleContactChange('wechat', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        placeholder="微信"
                      />
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={formData.contact?.hidden}
                        onChange={(e) => handleContactChange('hidden', e.target.checked.toString())}
                        className="rounded text-green-500"
                      />
                      <span className="text-sm text-gray-600">隐藏联系方式（仅自己可见）</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* 步骤2: 个人介绍 */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      一句话介绍自己 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.intro}
                      onChange={(e) => handleInputChange('intro', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="用一句话让大家认识你"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      兴趣爱好
                    </label>
                    <input
                      type="text"
                      value={formData.hobbies}
                      onChange={(e) => handleInputChange('hobbies', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="例如：显微镜观察、植物培育、户外探险"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      人生格言
                    </label>
                    <input
                      type="text"
                      value={formData.motto}
                      onChange={(e) => handleInputChange('motto', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="激励你前行的一句话"
                    />
                  </div>
                </motion.div>
              )}

              {/* 步骤3: 与老K老师 */}
              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      给老K老师的话
                    </label>
                    <textarea
                      value={formData.toTeacher}
                      onChange={(e) => handleInputChange('toTeacher', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[100px]"
                      placeholder="写下你想对老K老师说的话..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      最难忘的一节生物课
                    </label>
                    <textarea
                      value={formData.memorableClass}
                      onChange={(e) => handleInputChange('memorableClass', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[100px]"
                      placeholder="分享你最难忘的生物课经历..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      老K老师对我的影响
                    </label>
                    <textarea
                      value={formData.teacherInfluence}
                      onChange={(e) => handleInputChange('teacherInfluence', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[80px]"
                      placeholder="老K老师对你产生了怎样的影响..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      想对未来学弟学妹说的话
                    </label>
                    <textarea
                      value={formData.toFutureStudents}
                      onChange={(e) => handleInputChange('toFutureStudents', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[80px]"
                      placeholder="给未来加入这棵树的学弟学妹的寄语..."
                    />
                  </div>
                </motion.div>
              )}

              {/* 步骤4: 成长记录 */}
              {currentStep === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      当前学校或职业
                    </label>
                    <input
                      type="text"
                      value={formData.currentSchool}
                      onChange={(e) => handleInputChange('currentSchool', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="例如：北京大学 生物科学专业"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      梦想与目标
                    </label>
                    <textarea
                      value={formData.dream}
                      onChange={(e) => handleInputChange('dream', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[100px]"
                      placeholder="你的梦想是什么？你正在为之努力吗..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      未来想回来看这棵树时留给自己的话
                    </label>
                    <textarea
                      value={formData.futureMessage}
                      onChange={(e) => handleInputChange('futureMessage', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[100px]"
                      placeholder="十年后回来看这棵树时，你想对自己说什么..."
                    />
                  </div>

                  {/* 头像上传预留 */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      头像（未来支持上传）
                    </label>
                    <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">未来版本将支持上传头像</p>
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