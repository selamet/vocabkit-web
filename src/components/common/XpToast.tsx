import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap } from 'lucide-react'

interface XpToastProps {
  xp: number
  onDone?: () => void
}

export function XpToast({ xp, onDone }: XpToastProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => { setVisible(false); setTimeout(() => onDone?.(), 400) }, 2200)
    return () => clearTimeout(t)
  }, [onDone])

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 350, damping: 24 }}
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
        >
          <div className="flex items-center gap-2.5 rounded-full bg-amber-500 px-5 py-3 shadow-xl shadow-amber-900/20">
            <motion.div
              animate={{ rotate: [0, -15, 15, -10, 10, 0] }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Zap size={18} className="fill-white text-white" />
            </motion.div>
            <span className="font-display text-base font-extrabold text-white">+{xp} XP</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
