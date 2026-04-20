'use client'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { ArrowUpRight, DollarSign, Users, CreditCard, Package } from 'lucide-react'
import { useEffect, useState } from 'react'

const metrics = [
  {
    title: 'Vendas Hoje',
    value: 'R$ 45.230,89',
    change: '+12%',
    icon: DollarSign,
    color: 'text-emerald-500 bg-emerald-500/10'
  },
  {
    title: 'Transações',
    value: '1.247',
    change: '+8%',
    icon: CreditCard,
    color: 'text-blue-500 bg-blue-500/10'
  },
  {
    title: 'Clientes Ativos',
    value: '2.456',
    change: '+3%',
    icon: Users,
    color: 'text-purple-500 bg-purple-500/10'
  },
  {
    title: 'Taxa Aprovação',
    value: '98.7%',
    change: '+0.3%',
    icon: ArrowUpRight,
    color: 'text-green-500 bg-green-500/10'
  }
]

export function MetricsGrid() {
  const [data, setData] = useState(metrics)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {data.map((metric, index) => {
        const Icon = metric.icon
        return (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br dark:from-slate-800 dark:to-slate-900">
              <CardHeader className="pb-3">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${metric.color} ring-1 ring-inset ring-white/10`}>
                  <Icon className="w-5 h-5" />
                </div>
                <CardTitle className="text-lg font-bold text-slate-900 dark:text-white mt-2">
                  {metric.value}
                </CardTitle>
                <p className="text-sm text-slate-500 dark:text-slate-400">{metric.title}</p>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  <ArrowUpRight className="w-4 h-4 mr-1" />
                  {metric.change} vs ontem
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}