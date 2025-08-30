import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { clsx } from 'clsx'

const MetricCard = ({ title, value, icon: Icon, trend, trendPositive = true }) => {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-primary-100 rounded-lg">
          <Icon className="text-primary" size={24} />
        </div>
        {trend && (
          <div className={clsx(
            'flex items-center space-x-1 text-sm font-medium',
            trendPositive ? 'text-green-600' : 'text-red-600'
          )}>
            {trendPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span>{trend}</span>
          </div>
        )}
      </div>
      
      <div className="text-2xl font-bold text-foreground mb-1">
        {value}
      </div>
      
      <div className="text-sm text-gray-600">
        {title}
      </div>
    </div>
  )
}

export default MetricCard