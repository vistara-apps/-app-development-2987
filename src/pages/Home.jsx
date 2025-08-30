import React from 'react'
import { Link } from 'react-router-dom'
import { Users, Target, BarChart3, Shield, Zap, TrendingUp } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: Users,
      title: 'Curated Influencer Marketplace',
      description: 'Access pre-vetted micro-influencers with proven engagement in your niche.'
    },
    {
      icon: Shield,
      title: 'Automated Vetting System',
      description: 'Instant authenticity scores help you choose the right influencers.'
    },
    {
      icon: Target,
      title: 'Campaign Management',
      description: 'Create and manage professional campaigns with ease.'
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Track ROI and optimize your influencer marketing strategy.'
    }
  ]

  const stats = [
    { label: 'Active Influencers', value: '2,500+', icon: Users },
    { label: 'Campaigns Launched', value: '1,200+', icon: Target },
    { label: 'Average ROI', value: '340%', icon: TrendingUp }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground mb-6">
              Democratize Influencer Marketing
              <span className="text-primary"> for Small Businesses</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Connect with authentic micro-influencers and run professional campaigns 
              that deliver real results. No more guesswork, no more wasted budget.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Link to="/marketplace" className="btn btn-primary text-lg px-8 py-3">
                <Zap size={20} className="mr-2" />
                Start Discovering
              </Link>
              <Link to="/campaigns" className="btn btn-outline text-lg px-8 py-3">
                View Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-primary" size={24} />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-foreground mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform provides all the tools and insights you need to run 
              successful influencer marketing campaigns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-8">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Ready to transform your marketing?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of small businesses already using AdSimple.
          </p>
          <Link to="/marketplace" className="btn bg-white text-primary hover:bg-gray-100 text-lg px-8 py-3">
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home