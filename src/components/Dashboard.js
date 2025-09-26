import React from 'react';

const Dashboard = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Header */}
        <div className="inline-block bg-purple-500/20 text-purple-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
          DASHBOARD
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
          Beautiful Interface, Powerful Results
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
          Experience a dashboard that combines stunning design with powerful functionality, 
          making complex data analysis feel effortless and intuitive.
        </p>

        {/* Interactive Dashboard Mockup */}
        <div className="relative max-w-5xl mx-auto transform hover:scale-105 transition-transform duration-500 group">
          <div className="glass rounded-3xl p-8 shadow-2xl group-hover:shadow-purple-500/20 transition-all duration-500">
            <div className="bg-slate-900/80 rounded-2xl p-6 min-h-96 relative overflow-hidden">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                  </div>
                  <h3 className="text-lg font-semibold text-white">Analytics Dashboard</h3>
                </div>
                <div className="flex space-x-2">
                  {['Today', 'Week', 'Month'].map((period, index) => (
                    <button 
                      key={period} 
                      className={`px-3 py-1 rounded-lg text-sm transition-all duration-300 ${
                        index === 1 
                          ? 'bg-indigo-500/30 text-indigo-300 border border-indigo-500/50' 
                          : 'bg-indigo-500/20 text-gray-400 hover:bg-indigo-500/30 hover:text-indigo-300'
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Main Chart */}
                <div className="md:col-span-2 glass-dark rounded-xl p-6">
                  <h4 className="text-lg font-semibold mb-4 text-white">Revenue Growth</h4>
                  <div className="h-48 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg relative overflow-hidden">
                    {/* Animated chart background */}
                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 to-transparent animate-pulse"></div>
                    
                    {/* Chart line animation */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200">
                      <path
                        d="M 0 150 Q 100 100 200 120 T 400 80"
                        stroke="url(#gradient)"
                        strokeWidth="3"
                        fill="none"
                        className="animate-pulse"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#6366f1" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    
                    <div className="absolute bottom-4 left-4 text-2xl font-bold text-indigo-400">
                      $2.4M
                    </div>
                    <div className="absolute bottom-4 right-4 text-green-400 text-sm font-semibold">
                      +23.5% ↗
                    </div>
                  </div>
                </div>

                {/* Side Stats */}
                <div className="space-y-4">
                  {[
                    { label: "Active Users", value: "45.2K", change: "+12%", color: "text-blue-400" },
                    { label: "Conversion Rate", value: "3.2%", change: "+0.8%", color: "text-green-400" },
                    { label: "Avg. Session", value: "4m 32s", change: "+15%", color: "text-purple-400" },
                    { label: "Revenue/User", value: "$53.40", change: "+7%", color: "text-pink-400" }
                  ].map((stat, idx) => (
                    <div key={idx} className="glass-dark rounded-lg p-4 hover:bg-white/10 transition-all duration-300 group/stat">
                      <div className="text-sm text-gray-400 group-hover/stat:text-gray-300 transition-colors">
                        {stat.label}
                      </div>
                      <div className={`text-xl font-bold ${stat.color} group-hover/stat:scale-110 transition-transform duration-300`}>
                        {stat.value}
                      </div>
                      <div className="text-sm text-green-400 font-medium">
                        {stat.change}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Section */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-dark rounded-xl p-6">
                  <h4 className="text-lg font-semibold mb-4 text-white">Top Performing Content</h4>
                  <div className="space-y-3">
                    {[
                      { name: "AI Analytics Guide", percentage: 95 },
                      { name: "Product Demo Video", percentage: 90 },
                      { name: "Integration Tutorial", percentage: 85 }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between group/item">
                        <span className="text-gray-300 group-hover/item:text-white transition-colors">
                          {item.name}
                        </span>
                        <div className="flex items-center space-x-2">
                          <div className="w-20 h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                              style={{ width: `${item.percentage}%` }}
                            />
                          </div>
                          <span className="text-indigo-400 font-semibold text-sm">
                            {item.percentage}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="glass-dark rounded-xl p-6">
                  <h4 className="text-lg font-semibold mb-4 text-white">Recent Activity</h4>
                  <div className="space-y-3">
                    {[
                      { text: "New user signup from Marketing Campaign", time: "2m ago" },
                      { text: "Integration with Slack completed", time: "5m ago" },
                      { text: "Dashboard exported to PDF", time: "12m ago" }
                    ].map((activity, idx) => (
                      <div key={idx} className="flex items-start space-x-3 group/activity">
                        <div className="w-2 h-2 bg-green-400 rounded-full mt-2 animate-pulse" style={{ animationDelay: `${idx * 0.5}s` }}></div>
                        <div className="flex-1">
                          <span className="text-sm text-gray-300 group-hover/activity:text-white transition-colors block">
                            {activity.text}
                          </span>
                          <span className="text-xs text-gray-500 group-hover/activity:text-gray-400 transition-colors">
                            {activity.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
          {[
            { icon: "⚡", title: "Real-time Updates", desc: "Live data synchronization" },
            { icon: "📱", title: "Mobile Optimized", desc: "Works on any device" },
            { icon: "🎨", title: "Fully Customizable", desc: "Drag & drop interface" }
          ].map((feature, idx) => (
            <div key={idx} className="text-center p-6 glass rounded-xl hover:bg-white/10 transition-all duration-300">
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h4 className="font-semibold mb-2 text-white">{feature.title}</h4>
              <p className="text-sm text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Dashboard;