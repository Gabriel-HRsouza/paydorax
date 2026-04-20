import { motion } from 'framer-motion'

export function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex items-center space-x-2"
    >
      <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-2xl flex items-center justify-center">
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L13.09 8.26L19 9L12 15.09L5 9L10.91 8.26L12 2Z"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" fill="none"/>
        </svg>
      </div>
      <div className="space-y-1">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
          PaydoraX
        </h1>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tracking-wider uppercase">
          O futuro dos pagamentos
        </p>
      </div>
    </motion.div>
  )
}