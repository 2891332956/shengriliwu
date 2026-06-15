'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import MemoryTree from '@/components/Tree/MemoryTree'
import Leaf from '@/components/Leaf/Leaf'
import EditYearCard from '@/components/Year/EditYearCard'
import yearsData from '@/data/years.json'
import teacherData from '@/data/teacher.json'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import type { Year } from '@/types'

interface Student {
  id: string
  created_at: string
  name: string
  year: string
  class_name: string
  avatar?: string
  message?: string
  memory?: string
}

export default function Home() {
  const router = useRouter()
  const [leaves, setLeaves] = useState<number[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [years, setYears] = useState<Year[]>(yearsData as Year[])
  const [isAddYearOpen, setIsAddYearOpen] = useState(false)
  const [fruitPositions, setFruitPositions] = useState<Record<string, { x: number; y: number }>>({})
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [showStudents, setShowStudents] = useState(false)

  // 在客户端加载后从 localStorage 读取数据
  useEffect(() => {
    // 从 localStorage 获取届别数据
    const storedYears = localStorage.getItem('years')
    if (storedYears) {
      try {
        setYears(JSON.parse(storedYears) as Year[])
      } catch {
        setYears(yearsData as Year[])
      }
    }

    // 从 localStorage 获取果实位置
    const storedPositions = localStorage.getItem('fruitPositions')
    if (storedPositions) {
      try {
        setFruitPositions(JSON.parse(storedPositions))
      } catch {
        setFruitPositions({})
      }
    }

    // 生成飘落的树叶
    const leafCount = 8
    const newLeaves = Array.from({ length: leafCount }, (_, i) => i)
    setLeaves(newLeaves)

    setTimeout(() => setIsLoaded(true), 500)
  }, [])

  // 从 Supabase 获取学生数据
  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from('students')
          .select('*')
          .order('created_at', { ascending: false })

        if (error) {
          console.error('获取学生数据失败:', error)
          return
        }

        setStudents(data || [])
      } catch (error) {
        console.error('获取学生数据异常:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStudents()
  }, [])

  const handleFruitClick = (yearId: string) => {
    router.push(`/year/${yearId}`)
  }

  // 添加新届别
  const handleAddYear = (data: Year) => {
    const newYear = { ...data, id: data.id || `${Date.now()}` }
    const updatedYears = [...years, newYear]
    setYears(updatedYears)
    
    // 保存到 localStorage
    localStorage.setItem('years', JSON.stringify(updatedYears))
    
    setIsAddYearOpen(false)
  }

  // 更新果实位置
  const handleUpdateFruitPosition = (yearId: string, x: number, y: number) => {
    const updatedPositions = { ...fruitPositions, [yearId]: { x, y } }
    setFruitPositions(updatedPositions)
    
    // 保存到 localStorage
    localStorage.setItem('fruitPositions', JSON.stringify(updatedPositions))
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* 背景渐变 - 天空 */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-200 via-sky-100 to-green-100" />

      {/* 云朵装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 w-32 h-16 bg-white rounded-full opacity-60"
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute top-20 right-20 w-40 h-20 bg-white rounded-full opacity-50"
          animate={{ x: [0, -30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute top-32 left-1/3 w-24 h-12 bg-white rounded-full opacity-40"
          animate={{ x: [0, 15, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* 飘落的树叶 */}
      {leaves.map((leaf, index) => (
        <Leaf key={leaf} delay={index * 2} startX={(index * 17) % 100} />
      ))}

      {/* 标题 */}
      <motion.header
        className="relative z-20 pt-6 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold text-amber-800 drop-shadow-sm">
          🌳 桃李记忆树 🌳
        </h1>
        <p className="mt-2 text-amber-700 text-sm md:text-base">
          点击果实，查看各届学生的祝福
        </p>
      </motion.header>

      {/* 管理按钮区域 */}
      <motion.div
        className="relative z-20 flex justify-center gap-3 mt-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <button
          onClick={() => setIsAddYearOpen(true)}
          className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg transition transform hover:scale-105 flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          添加新届别
        </button>
        <button
          onClick={() => setShowStudents(!showStudents)}
          className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg transition transform hover:scale-105 flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          {showStudents ? '隐藏学生' : `学生列表 (${students.length})`}
        </button>
      </motion.div>

      {/* 记忆树主体 */}
      <motion.div
        className="relative z-10 h-[calc(100vh-160px)] mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 1 }}
      >
        <MemoryTree
          years={years}
          teacher={teacherData}
          onFruitClick={handleFruitClick}
          fruitPositions={fruitPositions}
          onUpdateFruitPosition={handleUpdateFruitPosition}
        />
      </motion.div>

      {/* 学生卡片列表 */}
      {showStudents && (
        <motion.div
          className="relative z-20 bg-white/80 backdrop-blur-sm border-t border-amber-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="max-w-6xl mx-auto px-4 py-6">
            <h2 className="text-xl font-bold text-amber-800 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              学生祝福墙
            </h2>
            
            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-green-500 border-t-transparent" />
                <p className="mt-2 text-gray-500">加载中...</p>
              </div>
            ) : students.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">暂无学生数据，快去创建名片吧！</p>
                <button
                  onClick={() => router.push('/submit')}
                  className="mt-4 px-4 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition"
                >
                  创建名片
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {students.map((student, index) => (
                  <motion.div
                    key={student.id}
                    className="bg-white rounded-xl shadow-md p-4 border border-amber-100"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-start gap-3">
                      {/* 头像 */}
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex-shrink-0 overflow-hidden flex items-center justify-center">
                        {student.avatar ? (
                          <img
                            src={student.avatar}
                            alt={student.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-amber-600 font-bold text-lg">
                            {student.name.charAt(0)}
                          </span>
                        )}
                      </div>
                      
                      {/* 内容 */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-amber-800">{student.name}</h3>
                        <div className="flex gap-2 text-sm text-gray-500 mt-1">
                          <span className="bg-amber-50 px-2 py-0.5 rounded text-amber-600">
                            {student.year}
                          </span>
                          <span className="bg-green-50 px-2 py-0.5 rounded text-green-600">
                            {student.class_name}
                          </span>
                        </div>
                        
                        {/* 留言 */}
                        {student.message && (
                          <div className="mt-2 text-sm text-gray-600 line-clamp-2">
                            <span className="text-amber-500">💬 </span>
                            {student.message}
                          </div>
                        )}
                        
                        {/* 回忆 */}
                        {student.memory && (
                          <div className="mt-2 text-sm text-gray-600 line-clamp-2">
                            <span className="text-green-500">📚 </span>
                            {student.memory}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* 底部装饰 */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-green-300/50 to-transparent pointer-events-none" />

      {/* 添加新届别弹窗 */}
      <EditYearCard
        year={{
          id: '',
          name: '',
          studentCount: 0,
          description: '',
          classInfo: '',
          headTeacher: '',
          message: ''
        }}
        isOpen={isAddYearOpen}
        onClose={() => setIsAddYearOpen(false)}
        onSave={handleAddYear}
      />
    </main>
  )
}