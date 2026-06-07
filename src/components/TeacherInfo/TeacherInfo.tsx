'use client'

import { motion } from 'framer-motion'

interface TeacherInfoProps {
  name: string
  title: string
  blessing: string
  motto: string
  avatar?: string
}

export default function TeacherInfo({ name, title, blessing, motto, avatar }: TeacherInfoProps) {
  return (
    <motion.div
      className="relative flex flex-col items-center px-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
    >
      {/* 教师信息卡片 */}
      <motion.div
        className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 text-center min-w-[200px]"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
      >
        {/* 姓名和职称 */}
        <motion.h1
          className="text-2xl md:text-3xl font-bold text-green-800"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {name}
        </motion.h1>
        <motion.p
          className="text-sm md:text-base text-green-600 mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          {title}
        </motion.p>

        {/* 祝福语 */}
        <motion.div
          className="mt-4 px-4 py-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-center text-green-800 font-medium text-sm">
            {blessing}
          </p>
        </motion.div>

        {/* 教师寄语 */}
        <motion.div
          className="mt-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <p className="text-center text-green-700 italic text-sm md:text-base">
            "{motto}"
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}