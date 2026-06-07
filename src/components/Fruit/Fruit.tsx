'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface FruitProps {
  id: string
  name: string
  year: string
  index: number
  onClick: () => void
}

export default function Fruit({ id, name, year, index, onClick }: FruitProps) {
  const [isHovered, setIsHovered] = useState(false)

  // 根据年份分配不同颜色
  const getColorByYear = (year: string) => {
    const colors: { [key: string]: { main: string; highlight: string } } = {
      '2025': { main: '#FF6B6B', highlight: '#FF8E8E' },
      '2024': { main: '#FFB347', highlight: '#FFCC80' },
      '2023': { main: '#87CEEB', highlight: '#B0E0E6' },
      '2022': { main: '#DDA0DD', highlight: '#E6E6FA' },
    }
    return colors[year] || colors['2025']
  }

  const color = getColorByYear(year)

  return (
    <motion.div
      className="absolute cursor-pointer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* 果实主体 */}
      <motion.div
        className="relative"
        animate={{
          rotate: isHovered ? 0 : [0, -3, 3, 0],
          scale: isHovered ? 1.2 : 1,
        }}
        transition={{
          rotate: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
          scale: { duration: 0.3 },
        }}
      >
        {/* 果实形状 - 苹果/桃子风格 */}
        <svg
          width="50"
          height="55"
          viewBox="0 0 50 55"
          className="drop-shadow-lg"
        >
          {/* 果实主体 */}
          <ellipse
            cx="25"
            cy="30"
            rx="20"
            ry="22"
            fill={color.main}
          />
          {/* 高光 */}
          <ellipse
            cx="18"
            cy="22"
            rx="6"
            ry="8"
            fill={color.highlight}
            opacity="0.6"
          />
          {/* 叶子 */}
          <ellipse
            cx="30"
            cy="8"
            rx="8"
            ry="4"
            fill="#228B22"
            transform="rotate(30 30 8)"
          />
          {/* 茎 */}
          <path
            d="M 25 8 Q 25 3, 28 2"
            stroke="#8B4513"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        {/* 悬停时显示学生姓名 */}
        <motion.div
          className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -10 }}
          transition={{ duration: 0.2 }}
        >
          <span className="bg-white/90 px-3 py-1 rounded-full text-sm font-medium shadow-md text-gray-700">
            {name}
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}