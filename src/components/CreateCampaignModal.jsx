import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { X, Calendar, DollarSign, Target } from 'lucide-react'
import InfluencerCard from './InfluencerCard'

const CreateCampaignModal = ({ onClose }) => {
  const { selectedInfluencers, createCampaign } = useApp()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    budget: ''
  })

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedInfluencers.length === 0) {
      alert('Please select at least one influencer')
      return
    }
    
    createCampaign({
      title: formData.title,
      description: formData.description,
      startDate: formData.startDate,
      endDate: formData.endDate,
      budget: parseInt(formData.budget) || 0
    })
    
    onClose()
  }

  const isFormValid = formData.title && formData.description && formData.startDate && 
                     formData.endDate && formData.budget && selectedInfluencers.length > 0

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-semibold text-foreground">Create New Campaign</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Campaign Details */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  className="input w-full"
                  placeholder="Enter campaign title"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  className="input w-full h-24 resize-none"
                  placeholder="Describe your campaign objectives and requirements"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar size={16} className="inline mr-1" />
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => updateField('startDate', e.target.value)}
                    className="input w-full"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar size={16} className="inline mr-1" />
                    End Date *
                  </label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => updateField('endDate', e.target.value)}
                    className="input w-full"
                    min={formData.startDate}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <DollarSign size={16} className="inline mr-1" />
                  Budget *
                </label>
                <input
                  type="number"
                  value={formData.budget}
                  onChange={(e) => updateField('budget', e.target.value)}
                  className="input w-full"
                  placeholder="Enter campaign budget"
                  min="0"
                  required
                />
              </div>
            </div>

            {/* Selected Influencers */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Target size={16} className="text-gray-500" />
                <h3 className="font-medium text-gray-700">
                  Selected Influencers ({selectedInfluencers.length})
                </h3>
              </div>
              
              {selectedInfluencers.length > 0 ? (
                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {selectedInfluencers.map(influencer => (
                    <InfluencerCard
                      key={influencer.influencerId}
                      influencer={influencer}
                      variant="compact"
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Users size={48} className="mx-auto mb-4 text-gray-300" />
                  <p>No influencers selected</p>
                  <p className="text-sm">Go to the marketplace to select influencers</p>
                </div>
              )}

              {selectedInfluencers.length > 0 && (
                <div className="mt-4 p-4 bg-primary-50 rounded-lg">
                  <div className="text-sm text-primary font-medium mb-2">Campaign Reach</div>
                  <div className="text-lg font-semibold text-primary">
                    {selectedInfluencers.reduce((sum, inf) => sum + inf.audienceSize, 0).toLocaleString()} followers
                  </div>
                  <div className="text-sm text-primary mt-1">
                    Avg. Engagement: {(selectedInfluencers.reduce((sum, inf) => sum + inf.engagementRate, 0) / selectedInfluencers.length).toFixed(1)}%
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end space-x-4 mt-8 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isFormValid}
              className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Campaign
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateCampaignModal