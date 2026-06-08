'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useMemo, useRef } from 'react'
import YearFruit from '../Fruit/YearFruit'
import TeacherInfo from '../TeacherInfo/TeacherInfo'

interface Year {
  id: string
  name: string
  studentCount: number
  description: string
}

interface Teacher {
  name: string
  avatar: string
  title?: string
  blessing?: string
  motto?: string
}

interface FruitPosition {
  x: number
  y: number
}

interface MemoryTreeProps {
  years: Year[]
  teacher: Teacher
  onFruitClick: (yearId: string) => void
  fruitPositions?: Record<string, FruitPosition>
  onUpdateFruitPosition?: (yearId: string, x: number, y: number) => void
}

export default function MemoryTree({ years, teacher, onFruitClick, fruitPositions, onUpdateFruitPosition }: MemoryTreeProps) {
  const [mounted, setMounted] = useState(false)
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const treeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // 计算果实位置 - 自然分布在树枝上
  const computedPositions = useMemo(() => {
    const positions: { x: number; y: number; branchIndex: number }[] = []
    
    const branchesCount = Math.max(5, Math.ceil(years.length / 2))
    
    for (let i = 0; i < years.length; i++) {
      const branchIndex = i % branchesCount
      const positionOnBranch = Math.floor(i / branchesCount)
      
      const baseAngle = -50 + branchIndex * 18
      const branchLength = 100 + (branchIndex % 4) * 30
      
      const distance = branchLength * (0.55 + positionOnBranch * 0.25)
      const angleRad = (baseAngle * Math.PI) / 180
      
      const centerX = 450
      const centerY = 380
      
      const x = centerX + Math.cos(angleRad) * distance
      const y = centerY + Math.sin(angleRad) * distance * 0.75
      
      positions.push({ x, y, branchIndex })
    }
    
    return positions
  }, [years.length])

  // 树枝数据 - 自然生长的大树枝
  const mainBranches = useMemo(() => {
    const result: {
      id: number
      startX: number
      startY: number
      endX: number
      endY: number
      curveX: number
      curveY: number
      thickness: number
    }[] = []
    
    const centerX = 450
    const centerY = 380
    
    const branchConfig = [
      { angle: -65, length: 220, curveOffset: -40 },
      { angle: -45, length: 180, curveOffset: -30 },
      { angle: -25, length: 150, curveOffset: -20 },
      { angle: -10, length: 120, curveOffset: -10 },
      { angle: 10, length: 140, curveOffset: 15 },
      { angle: 30, length: 170, curveOffset: 30 },
      { angle: 50, length: 200, curveOffset: 45 },
      { angle: 70, length: 230, curveOffset: 50 },
    ]
    
    branchConfig.forEach((config, index) => {
      const angleRad = (config.angle * Math.PI) / 180
      const length = config.length + ((index * 17) % 30)
      const thickness = 15 - index * 1.2
      
      const startX = centerX + Math.cos(angleRad) * 40
      const startY = centerY + Math.sin(angleRad) * 30
      
      const endX = centerX + Math.cos(angleRad) * length
      const endY = centerY + Math.sin(angleRad) * length * 0.65
      
      const curveX = startX + Math.cos(angleRad) * length * 0.4 + config.curveOffset
      const curveY = startY + Math.sin(angleRad) * length * 0.35 - 20
      
      result.push({
        id: index,
        startX,
        startY,
        endX,
        endY,
        curveX,
        curveY,
        thickness: Math.max(5, thickness)
      })
    })
    
    return result
  }, [])

  // 树叶团数据 - 参考图片中的树冠结构
  const leafClusters = useMemo(() => {
    const result: { 
      cx: number; cy: number; rx: number; ry: number; hue: number; lightness: number; opacity: number 
    }[] = []
    
    const clusters = [
      { cx: 450, cy: 150, rx: 120, ry: 80 },
      { cx: 280, cy: 200, rx: 90, ry: 60 },
      { cx: 200, cy: 280, rx: 70, ry: 50 },
      { cx: 620, cy: 200, rx: 90, ry: 60 },
      { cx: 700, cy: 280, rx: 70, ry: 50 },
      { cx: 300, cy: 320, rx: 80, ry: 55 },
      { cx: 600, cy: 320, rx: 80, ry: 55 },
      { cx: 250, cy: 420, rx: 65, ry: 45 },
      { cx: 180, cy: 500, rx: 55, ry: 40 },
      { cx: 650, cy: 420, rx: 65, ry: 45 },
      { cx: 720, cy: 500, rx: 55, ry: 40 },
      { cx: 380, cy: 450, rx: 50, ry: 35 },
      { cx: 520, cy: 450, rx: 50, ry: 35 },
    ]
    
    clusters.forEach((cluster, i) => {
      const hue = 105 + (i % 3) * 8
      const lightness = 28 + (i % 4) * 6
      const opacity = 0.7 + (i % 3) * 0.1
      
      result.push({
        ...cluster,
        hue,
        lightness,
        opacity
      })
    })
    
    return result
  }, [])

  // 小树叶点缀
  const smallLeaves = useMemo(() => {
    const result: { x: number; y: number; size: number; rotation: number; hue: number }[] = []
    
    for (let i = 0; i < 60; i++) {
      const angle = (i / 60) * Math.PI * 2
      const radius = 150 + ((i * 13) % 120)
      const layerOffset = ((i % 4) * 10) - 20
      
      const x = 450 + Math.cos(angle) * radius
      const y = 380 + Math.sin(angle) * radius * 0.5 + layerOffset
      
      result.push({
        x,
        y,
        size: 6 + ((i * 7) % 6),
        rotation: (i * 17) % 360,
        hue: 100 + ((i * 5) % 15)
      })
    }
    
    return result
  }, [])

  // 处理拖拽结束，保存位置
  const handleDragEnd = (yearId: string, event: any, info: any) => {
    setDraggingId(null)
    
    if (!treeRef.current || !onUpdateFruitPosition) return
    
    const rect = treeRef.current.getBoundingClientRect()
    const x = ((info.point.x - rect.left) / rect.width) * 900
    const y = ((info.point.y - rect.top) / rect.height) * 850
    
    onUpdateFruitPosition(yearId, Math.max(0, Math.min(900, x)), Math.max(0, Math.min(850, y)))
  }

  // 获取果实位置
  const getFruitPosition = (yearId: string, index: number) => {
    if (fruitPositions && fruitPositions[yearId]) {
      return fruitPositions[yearId]
    }
    return { x: computedPositions[index]?.x || 450, y: computedPositions[index]?.y || 300 }
  }

  return (
    <div ref={treeRef} className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* 树的SVG */}
      <motion.svg
        viewBox="0 0 900 850"
        className="w-full h-full max-w-4xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <defs>
          <linearGradient id="trunkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4E342E" />
            <stop offset="20%" stopColor="#6D4C41" />
            <stop offset="40%" stopColor="#795548" />
            <stop offset="60%" stopColor="#8D6E63" />
            <stop offset="80%" stopColor="#6D4C41" />
            <stop offset="100%" stopColor="#4E342E" />
          </linearGradient>
          
          <linearGradient id="branchGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6D4C41" />
            <stop offset="50%" stopColor="#795548" />
            <stop offset="100%" stopColor="#5D4037" />
          </linearGradient>
          
          <linearGradient id="grassGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A5D6A7" />
            <stop offset="100%" stopColor="#4CAF50" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="900" height="850" fill="#87CEEB" opacity="0.3" />

        <motion.ellipse
          cx="450"
          cy="830"
          rx="400"
          ry="35"
          fill="url(#grassGradient)"
          opacity="0.8"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{ transformOrigin: 'center bottom' }}
        />
        
        <motion.ellipse
          cx="450"
          cy="820"
          rx="350"
          ry="22"
          fill="#C8E6C9"
          opacity="0.6"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        />

        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          <path
            d="M 400 750 Q 350 780, 280 800 Q 220 815, 160 805 Q 140 802, 150 790"
            fill="#4E342E"
            opacity="0.9"
          />
          <path
            d="M 420 750 Q 390 770, 340 785 Q 300 795, 260 788"
            fill="#5D4037"
            opacity="0.8"
          />
          <path
            d="M 500 750 Q 550 780, 620 800 Q 680 815, 740 805 Q 760 802, 750 790"
            fill="#4E342E"
            opacity="0.9"
          />
          <path
            d="M 480 750 Q 510 770, 560 785 Q 600 795, 640 788"
            fill="#5D4037"
            opacity="0.8"
          />
          <path
            d="M 430 750 Q 440 775, 450 790 Q 460 805, 440 815 Q 430 818, 430 810"
            fill="#3E2723"
            opacity="0.7"
          />
        </motion.g>

        <motion.path
          d="M 400 750 
             Q 380 650, 365 550 
             Q 350 450, 360 380 
             Q 370 340, 400 300
             Q 430 280, 450 290
             Q 470 300, 480 340
             Q 490 380, 500 450
             Q 510 550, 495 650
             Q 480 750, 500 750
             Z"
          fill="url(#trunkGradient)"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          style={{ transformOrigin: 'center bottom' }}
        />

        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
        >
          <path d="M 400 700 Q 395 650, 390 600 Q 385 550, 388 500" stroke="#3E2723" strokeWidth="3" fill="none" opacity="0.3" />
          <path d="M 390 680 Q 385 630, 380 580" stroke="#3E2723" strokeWidth="2" fill="none" opacity="0.25" />
          <path d="M 380 650 Q 375 600, 372 550" stroke="#3E2723" strokeWidth="2" fill="none" opacity="0.2" />
          <path d="M 450 700 Q 455 650, 460 600 Q 465 550, 462 500" stroke="#3E2723" strokeWidth="3" fill="none" opacity="0.3" />
          <path d="M 460 680 Q 465 630, 470 580" stroke="#3E2723" strokeWidth="2" fill="none" opacity="0.25" />
          <path d="M 470 650 Q 475 600, 478 550" stroke="#3E2723" strokeWidth="2" fill="none" opacity="0.2" />
          <ellipse cx="425" cy="500" rx="35" ry="12" fill="#3E2723" opacity="0.2" />
          <ellipse cx="425" cy="600" rx="40" ry="14" fill="#3E2723" opacity="0.15" />
        </motion.g>

        {mainBranches.map((branch, index) => (
          <motion.path
            key={branch.id}
            d={`M ${branch.startX} ${branch.startY} Q ${branch.curveX} ${branch.curveY}, ${branch.endX} ${branch.endY}`}
            stroke="url(#branchGradient)"
            strokeWidth={branch.thickness}
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, delay: 1.5 + index * 0.15 }}
          />
        ))}

        {leafClusters.map((cluster, i) => (
          <motion.ellipse
            key={i}
            cx={cluster.cx}
            cy={cluster.cy}
            rx={cluster.rx}
            ry={cluster.ry}
            fill={`hsl(${cluster.hue}, 60%, ${cluster.lightness}%)`}
            opacity={cluster.opacity}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, delay: 2.5 + i * 0.12 }}
            style={{ transformOrigin: 'center' }}
          />
        ))}

        <motion.ellipse
          cx="450"
          cy="140"
          rx="100"
          ry="50"
          fill="#C8E6C9"
          opacity="0.4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 4 }}
        />

        {mounted && smallLeaves.map((leaf, i) => (
          <motion.ellipse
            key={i}
            cx={leaf.x}
            cy={leaf.y}
            rx={leaf.size}
            ry={leaf.size * 0.5}
            fill={`hsl(${leaf.hue}, 55%, 40%)`}
            transform={`rotate(${leaf.rotation}, ${leaf.x}, ${leaf.y})`}
            opacity="0.6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 3.5 + (i % 20) * 0.05 }}
          />
        ))}
      </motion.svg>

      {/* 教师信息 - 树干中央 */}
      <motion.div
        className="absolute z-10"
        style={{
          left: '50%',
          top: '55%',
          transform: 'translate(-50%, -50%)',
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 0.8 }}
      >
        <TeacherInfo
          name={teacher.name}
          title={teacher.title || '教师'}
          blessing={teacher.blessing || ''}
          motto={teacher.motto || ''}
          avatar={teacher.avatar}
        />
      </motion.div>

      {/* 果实 - 届别，支持拖拽 */}
      {mounted && years && years.map((year, index) => {
        const pos = getFruitPosition(year.id, index)
        const isDragging = draggingId === year.id
        
        return (
          <motion.div
            key={year.id}
            className="absolute z-20"
            style={{
              left: `${(pos.x / 900) * 100}%`,
              top: `${(pos.y / 850) * 100}%`,
              transform: 'translate(-50%, -50%)',
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              delay: 3.5 + index * 0.2,
              duration: 0.6,
              type: 'spring',
              stiffness: 80
            }}
          >
            <motion.div
              drag
              dragMomentum={false}
              dragElastic={0.1}
              dragConstraints={treeRef}
              onDragStart={() => setDraggingId(year.id)}
              onDragEnd={(event, info) => handleDragEnd(year.id, event, info)}
              whileDrag={{ scale: 1.3, zIndex: 50, cursor: 'grabbing' }}
              whileHover={{ scale: 1.15, zIndex: 40, cursor: 'grab' }}
              className="relative"
            >
              {/* 拖拽提示 */}
              {isDragging && (
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/70 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  拖拽移动位置
                </div>
              )}
              <YearFruit
                id={year.id}
                name={year.name}
                studentCount={year.studentCount}
                description={year.description}
                index={index}
                onClick={() => !draggingId && onFruitClick(year.id)}
              />
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}