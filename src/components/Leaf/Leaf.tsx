'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface LeafProps {
  delay?: number
  startX?: number
}

export default function Leaf({ delay = 0, startX }: LeafProps) {
  const [position] = useState({
    x: startX ?? Math.random() * 100,
    duration: 8 + Math.random() * 4,
    rotate: Math.random() * 360,
  })

  return (
    <motion.div
      className="fixed pointer-events-none z-10"
      initial={{ 
        x: `${position.x}vw`, 
        y: '-5vh',
        rotate: 0,
        opacity: 0.8
      }}
      animate={{ 
        y: '105vh',
        rotate: position.rotate + 360,
        opacity: [0.8, 0.6, 0.4, 0.2]
      }}
      transition={{ 
        duration: position.duration,
        delay,
        repeat: Infinity,
        ease: 'linear'
      }}
    >
      <svg width="20" height="25" viewBox="0 0 20 25">
        <ellipse cx="10" cy="12" rx="8" ry="11" fill="#228B22" opacity="0.7" />
        <path d="M 10 1 L 10 23" stroke="#1a6b1a" strokeWidth="1" opacity="0.5" />
      </svg>
    </motion.div>
  )
}