import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import AnalyticsChart from '../components/AnalyticsChart'
import MetricCard from '../components/MetricCard'
import { BarChart3, TrendingUp, Users, Target, DollarSign, Eye } from 'lucide-react'

const Analytics = () => {
  const { campaigns } = useApp()
  const [selectedPeriod, setSelectedPeriod] = useState('30d')

  // Calculate overall metrics
  const totalMetrics = campaigns.reduce((acc, campaign) => ({
    reach: acc.reach + (campaign.metrics?.reach || 0),
    engagement: acc.engagement + (campaign.metrics?.engagement || 0),
    clicks: acc.clicks + (campaign.metrics?.clicks || 0),
    conversions: acc.conversions + (campaign.metrics?.conversions || 0),
    budget: acc.budget + campaign.budget
  }), { reach: 0, engagement: 0, clicks: 0, conversions: 0, budget: 0 })

  const roi = totalMetrics.budget > 0 
    ? ((totalMetrics.conversions * 50 - totalMetrics.budget) / totalMetrics.budget * 100)
    : 0

  const engagementRate = totalMetrics.reach > 0 
    ? (totalMetrics.engagement / totalMetrics.reach * 100)
    : 0

  const conversionRate = totalMetrics.clicks > 0 
    ? (totalMetrics.conversions / totalMetrics.clicks * 100)
    : 0

  // Sample data for charts
  const reachData = [
    { name: 'Week 1', reach: 8000, engagement: 320 },
    { name: 'Week 2', reach: 12000, engagement: 480 },
    { name: 'Week 3', reach: 15000, engagement: 750 },
    { name: 'Week 4', reach: 18000, engagement: 900 }
  ]

  const campaignPerformance = campaigns.map(campaign => ({
    name: campaign.title.substring(0, 15) + '...',
    reach: campaign.metrics?.reach || 0,
    engagement: campaign.metrics?.engagement || 0,
    conversions: campaign.metrics?.conversions || 0
  }))

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">
            Analytics Dashboard
          </h1>
          <p className="text-gray-600">
            Track your campaign performance and optimize your strategy.
          </p>
        </div>
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="input"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Reach"
          value={totalMetrics.reach.toLocaleString()}
          icon={Eye}
          trend="+12.5%"
          trendPositive={true}
        />
        <MetricCard
          title="Engagement Rate"
          value={`${engagementRate.toFixed(1)}%`}
          icon={Users}
          trend="+3.2%"
          trendPositive={true}
        />
        <MetricCard
          title="Conversion Rate"
          value={`${conversionRate.toFixed(1)}%`}
          icon={Target}
          trend="+1.8%"
          trendPositive={true}
        />
        <MetricCard
          title="ROI"
          value={`${roi.toFixed(0)}%`}
          icon={DollarSign}
          trend="+24.1%"
          trendPositive={true}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Reach & Engagement Trend
          </h3>
          <AnalyticsChart
            data={reachData}
            type="line"
            dataKeys={['reach', 'engagement']}
            colors={['hsl(220 89.8% 45.1%)', 'hsl(319 91.7% 51%)']}
          />
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Campaign Performance
          </h3>
          <AnalyticsChart
            data={campaignPerformance}
            type="bar"
            dataKeys={['reach']}
            colors={['hsl(220 89.8% 45.1%)']}
          />
        </div>
      </div>

      {/* Campaign Details Table */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Campaign Performance Details
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 font-medium text-gray-600">Campaign</th>
                <th className="text-left py-3 font-medium text-gray-600">Status</th>
                <th className="text-left py-3 font-medium text-gray-600">Reach</th>
                <th className="text-left py-3 font-medium text-gray-600">Engagement</th>
                <th className="text-left py-3 font-medium text-gray-600">Conversions</th>
                <th className="text-left py-3 font-medium text-gray-600">Budget</th>
                <th className="text-left py-3 font-medium text-gray-600">ROI</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map(campaign => {
                const campaignRoi = campaign.budget > 0 
                  ? (((campaign.metrics?.conversions || 0) * 50 - campaign.budget) / campaign.budget * 100)
                  : 0
                
                return (
                  <tr key={campaign.campaignId} className="border-b border-gray-100">
                    <td className="py-3">
                      <div>
                        <div className="font-medium text-foreground">{campaign.title}</div>
                        <div className="text-sm text-gray-500">{campaign.startDate} - {campaign.endDate}</div>
                      </div>
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        campaign.status === 'active' ? 'bg-green-100 text-green-800' :
                        campaign.status === 'planning' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {campaign.status}
                      </span>
                    </td>
                    <td className="py-3 text-foreground">
                      {(campaign.metrics?.reach || 0).toLocaleString()}
                    </td>
                    <td className="py-3 text-foreground">
                      {(campaign.metrics?.engagement || 0).toLocaleString()}
                    </td>
                    <td className="py-3 text-foreground">
                      {(campaign.metrics?.conversions || 0).toLocaleString()}
                    </td>
                    <td className="py-3 text-foreground">
                      ${campaign.budget.toLocaleString()}
                    </td>
                    <td className="py-3">
                      <span className={`font-medium ${campaignRoi >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {campaignRoi.toFixed(0)}%
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Analytics