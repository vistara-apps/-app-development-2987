import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Users, Target, BarChart3 } from 'lucide-react'

const Navbar = () => {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/marketplace', label: 'Influencers', icon: Users },
    { path: '/campaigns', label: 'Campaigns', icon: Target },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 }
  ]

  return (
    <nav className="bg-surface border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AS</span>
            </div>
            <span className="text-xl font-bold text-foreground">AdSimple</span>
          </Link>

          <div className="flex items-center space-x-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === path
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Icon size={16} />
                <span>{label}</span>
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-600">Pro Plan</span>
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-primary font-medium text-sm">U</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar