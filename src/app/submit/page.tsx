'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'

export default function SubmitPage() {
  const [formData, setFormData] = useState({
    name: '',
    year: '',
    class_name: '',
    avatar: '',
    message: '',
    memory: ''
  })
  
  const [errors, setErrors] = useState<{ [key: string]: string | undefined }>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // 清除对应字段的错误
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}
    
    if (!formData.name.trim()) {
      newErrors.name = '请输入姓名'
    }
    if (!formData.year.trim()) {
      newErrors.year = '请输入届别'
    }
    if (!formData.class_name.trim()) {
      newErrors.class_name = '请输入班级'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setStatus('loading')
    setMessage('')

    try {
      const { data, error } = await supabase
        .from('students')
        .insert({
          name: formData.name.trim(),
          year: formData.year.trim(),
          class_name: formData.class_name.trim(),
          avatar: formData.avatar.trim() || null,
          message: formData.message.trim() || null,
          memory: formData.memory.trim() || null
        })
        .select()

      if (error) {
        throw error
      }

      setStatus('success')
      setMessage('提交成功！感谢您的分享')
      
      // 重置表单
      setFormData({
        name: '',
        year: '',
        class_name: '',
        avatar: '',
        message: '',
        memory: ''
      })
      
    } catch (error: any) {
      setStatus('error')
      setMessage(`提交失败: ${error.message || '未知错误'}`)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-200 via-sky-100 to-green-100 py-8 px-4">
      <motion.div
        className="max-w-xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-center text-amber-800 mb-8">
          创建我的名片
        </h1>

        {/* 状态提示 */}
        {status === 'success' && (
          <motion.div
            className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            ✅ {message}
          </motion.div>
        )}
        
        {status === 'error' && (
          <motion.div
            className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            ❌ {message}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-6 space-y-5">
          {/* 姓名 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              姓名 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition ${
                errors.name ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
              placeholder="请输入您的姓名"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* 届别 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              届别 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.year}
              onChange={(e) => handleInputChange('year', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition ${
                errors.year ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
              placeholder="如：2025届"
            />
            {errors.year && (
              <p className="text-red-500 text-sm mt-1">{errors.year}</p>
            )}
          </div>

          {/* 班级 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              班级 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.class_name}
              onChange={(e) => handleInputChange('class_name', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition ${
                errors.class_name ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
              placeholder="如：高三1班"
            />
            {errors.class_name && (
              <p className="text-red-500 text-sm mt-1">{errors.class_name}</p>
            )}
          </div>

          {/* 头像 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              头像 URL（选填）
            </label>
            <input
              type="text"
              value={formData.avatar}
              onChange={(e) => handleInputChange('avatar', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
              placeholder="请输入头像图片链接"
            />
          </div>

          {/* 给老师的话 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              给老K老师的话（选填）
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => handleInputChange('message', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
              rows={3}
              placeholder="写下您想对老师说的话..."
            />
          </div>

          {/* 最难忘的课 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              最难忘的一堂课（选填）
            </label>
            <textarea
              value={formData.memory}
              onChange={(e) => handleInputChange('memory', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
              rows={3}
              placeholder="分享您最难忘的课堂回忆..."
            />
          </div>

          {/* 提交按钮 */}
          <motion.button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {status === 'loading' ? '提交中...' : '提交名片'}
          </motion.button>
        </form>
      </motion.div>
    </main>
  )
}