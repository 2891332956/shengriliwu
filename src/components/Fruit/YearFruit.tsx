'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface YearFruitProps {
  id: string
  name: string
  studentCount: number
  description: string
  index: number
  onClick: () => void
}

export default function YearFruit({ id, name, studentCount, description, index, onClick }: YearFruitProps) {
  const [isHovered, setIsHovered] = useState(false)

  // 根据年份分配不同颜色 - 模拟不同成熟度的果实
  const getColorByYear = (yearId: string) => {
    const yearNum = parseInt(yearId)
    const currentYear = 2025
    const yearsAgo = currentYear - yearNum
    
    // 越早的届别颜色越深（更成熟）
    if (yearsAgo >= 5) {
      return { main: '#C62828', highlight: '#EF5350', dark: '#B71C1C', leaf: '#1B5E20' }
    } else if (yearsAgo >= 3) {
      return { main: '#E65100', highlight: '#FF8F00', dark: '#BF360C', leaf: '#2E7D32' }
    } else if (yearsAgo >= 1) {
      return { main: '#FF8F00', highlight: '#FFB300', dark: '#E65100', leaf: '#388E3C' }
    } else {
      return { main: '#FFCA28', highlight: '#FFE082', dark: '#FF8F00', leaf: '#43A047' }
    }
  }

  const color = getColorByYear(id)

  return (
    <motion.div
      className="absolute cursor-pointer"
      initial={{ scale: 0, opacity: 0, y: -20 }}
      animate={{ 
        scale: 1, 
        opacity: 1, 
        y: 0,
      }}
      transition={{ 
        delay: index * 0.15, 
        duration: 0.6,
        type: 'spring',
        stiffness: 80
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* 果实悬挂动画 */}
      <motion.div
        className="relative"
        animate={{
          rotate: isHovered ? 0 : [0, -3, 2, -1, 0],
          y: isHovered ? 0 : [0, 2, -1, 1, 0],
        }}
        transition={{
          rotate: { duration: 4 + index * 0.5, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 3 + index * 0.3, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        {/* 果实形状 - 自然果实风格 */}
        <svg
          width="80"
          height="90"
          viewBox="0 0 80 90"
          className="drop-shadow-lg"
        >
          {/* 定义渐变 */}
          <defs>
            <radialGradient id={`fruitGrad-${id}`} cx="35%" cy="35%">
              <stop offset="0%" stopColor={color.highlight} />
              <stop offset="50%" stopColor={color.main} />
              <stop offset="100%" stopColor={color.dark} />
            </radialGradient>
          </defs>
          
          {/* 果实主体 - 更自然的形状 */}
          <path
            d="M 40 25 
               Q 55 30, 60 45 
               Q 65 60, 55 70 
               Q 45 80, 40 78 
               Q 35 80, 25 70 
               Q 15 60, 20 45 
               Q 25 30, 40 25
               Z"
            fill={`url(#fruitGrad-${id})`}
          />
          
          {/* 高光效果 */}
          <ellipse
            cx="28"
            cy="38"
            rx="10"
            ry="12"
            fill="white"
            opacity="0.25"
          />
          
          {/* 果实纹理 */}
          <path
            d="M 40 30 Q 42 50, 40 70"
            stroke={color.dark}
            strokeWidth="1"
            fill="none"
            opacity="0.2"
          />
          
          {/* 叶子 - 更自然的叶子形状 */}
          <path
            d="M 45 20 Q 55 15, 62 18 Q 58 22, 50 24 Q 45 22, 45 20"
            fill={color.leaf}
          />
          <path
            d="M 38 22 Q 28 17, 20 20 Q 25 24, 33 26 Q 38 24, 38 22"
            fill={color.leaf}
            opacity="0.9"
          />
          
          {/* 茎 */}
          <path
            d="M 40 20 Q 38 12, 42 8"
            stroke="#5D4037"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          
          {/* 茎连接点 */}
          <circle cx="40" cy="20" r="3" fill="#5D4037" />
        </svg>

        {/* 年份文字 - 果实上 */}
        <div className="absolute top-[50%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
          <span className="text-white font-bold text-base drop-shadow-md">
            {name.replace('届', '')}
          </span>
        </div>

        {/* 悬停时显示详细信息 */}
        <motion.div
          className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap z-30"
          initial={{ opacity: 0, y: -10, scale: 0.9 }}
          animate={{ 
            opacity: isHovered ? 1 : 0, 
            y: isHovered ? 0 : -10,
            scale: isHovered ? 1 : 0.9
          }}
          transition={{ duration: 0.25 }}
        >
          <div className="bg-white/95 backdrop-blur-sm px-5 py-3 rounded-xl shadow-xl text-center border border-green-100">
            <span className="text-green-800 font-semibold text-sm block">
              {description}
            </span>
            <span className="text-green-600 text-xs block mt-1">
              🌱 {studentCount}位同学
            </span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}