'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function DebugPage() {
  const [status, setStatus] = useState<'loading' | 'connected' | 'error'>('loading')
  const [errorMessage, setErrorMessage] = useState('')
  const [envVars, setEnvVars] = useState<{ url: string; key: string }>({ url: '', key: '' })
  const [testData, setTestData] = useState<any[]>([])

  useEffect(() => {
    // 检查环境变量
    setEnvVars({
      url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '已配置' : '未配置'
    })

    // 测试数据库连接
    const testConnection = async () => {
      try {
        const { data, error } = await supabase.from('students').select('*').limit(1)
        
        if (error) {
          throw error
        }
        
        setTestData(data || [])
        setStatus('connected')
      } catch (error: any) {
        setErrorMessage(error.message || '连接失败')
        setStatus('error')
      }
    }

    testConnection()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6">🔍 数据库连接诊断</h1>
        
        <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
          {/* 环境变量检查 */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-3">📋 环境变量配置</h2>
            <div className="grid gap-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">NEXT_PUBLIC_SUPABASE_URL</span>
                <span className={envVars.url ? 'text-green-600 font-medium' : 'text-red-500'}>
                  {envVars.url ? '✓ 已配置' : '✗ 未配置'}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">NEXT_PUBLIC_SUPABASE_ANON_KEY</span>
                <span className={envVars.key === '已配置' ? 'text-green-600 font-medium' : 'text-red-500'}>
                  {envVars.key}
                </span>
              </div>
            </div>
          </div>

          {/* 连接状态 */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-3">🔌 数据库连接状态</h2>
            <div className="p-4 rounded-lg" style={{
              backgroundColor: status === 'connected' ? '#dcfce7' : status === 'error' ? '#fee2e2' : '#f3f4f6'
            }}>
              <div className="flex items-center gap-2">
                {status === 'loading' && (
                  <>
                    <div className="w-5 h-5 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
                    <span className="text-gray-600">正在测试连接...</span>
                  </>
                )}
                {status === 'connected' && (
                  <>
                    <span className="text-2xl">✅</span>
                    <span className="text-green-700 font-medium">数据库连接成功！</span>
                  </>
                )}
                {status === 'error' && (
                  <>
                    <span className="text-2xl">❌</span>
                    <span className="text-red-700 font-medium">数据库连接失败</span>
                  </>
                )}
              </div>
              {status === 'error' && (
                <p className="mt-2 text-red-600 text-sm">{errorMessage}</p>
              )}
            </div>
          </div>

          {/* 数据测试 */}
          {status === 'connected' && (
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-3">📊 数据查询测试</h2>
              <div className="p-4 bg-gray-50 rounded-lg">
                {testData.length > 0 ? (
                  <p className="text-green-600">✓ 成功读取到 {testData.length} 条测试数据</p>
                ) : (
                  <p className="text-gray-500">数据库为空（正常，还没有数据）</p>
                )}
              </div>
            </div>
          )}

          {/* 常见问题排查 */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-3">💡 常见问题排查</h2>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-amber-500">•</span>
                <span><strong>环境变量未配置：</strong>在 Vercel/服务器配置中添加 NEXT_PUBLIC_SUPABASE_URL 和 NEXT_PUBLIC_SUPABASE_ANON_KEY</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500">•</span>
                <span><strong>RLS 策略问题：</strong>在 Supabase 控制台检查 students 表的 RLS 是否允许匿名访问</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500">•</span>
                <span><strong>表名错误：</strong>确保表名为 students（小写）</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500">•</span>
                <span><strong>字段不匹配：</strong>确保表包含 id, created_at, name, year, class_name, avatar, message, memory 字段</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}