import React from 'react';

const Features = () => {
  const features = [
    {
      icon: "🤖",
      title: "AI-Powered Analytics",
      description: "Advanced machine learning algorithms analyze your data to provide actionable insights and predictive recommendations.",
      features: ["Predictive Modeling", "Anomaly Detection", "Smart Recommendations", "Automated Reports"]
    },
    {
      icon: "⚡",
      title: "Real-time Collaboration",
      description: "Work seamlessly with your team across different time zones with live updates and synchronized workspaces.",
      features: ["Live Editing", "Version Control", "Team Chat", "Activity Tracking"]
    },
    {
      icon: "🔒",
      title: "Enterprise Security",
      description: "Bank-level encryption and compliance standards ensure your sensitive data remains protected.",
      features: ["End-to-End Encryption", "SSO Integration", "Audit Logs", "Compliance Ready"]
    },
    {
      icon: "📊",
      title: "Advanced Dashboards",
      description: "Create stunning, interactive dashboards that make complex data easy to understand and act upon.",
      features: ["Drag & Drop Builder", "Custom Widgets", "Real-time Updates", "Mobile Responsive"]
    },
    {
      icon: "🚀",
      title: "Seamless Integrations",
      description: "Connect with 100+ popular tools and platforms through our robust API and pre-built connectors.",
      features: ["REST API", "Webhooks", "SDK Libraries", "Custom Connectors"]
    },
    {
      icon: "⚙️",
      title: "Intelligent Automation",
      description: "Eliminate repetitive tasks with smart workflows that learn and adapt to your business processes.",
      features: ["Workflow Builder", "Smart Triggers", "Conditional Logic", "Schedule Automation"]
    }
  ];

  return (
    <section id="features" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-indigo-500/20 text-indigo-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            FEATURES
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Our comprehensive suite of AI-powered tools helps you analyze data, 
            collaborate effectively, and make informed decisions at scale.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group p-8 glass rounded-2xl hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:border-indigo-500/30 relative overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Top Border Accent */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                
                {/* Title */}
                <h3 className="text-2xl font-bold mb-4 group-hover:text-indigo-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-300 mb-6 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  {feature.description}
                </p>
                
                {/* Feature List */}
                <ul className="space-y-2">
                  {feature.features.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full group-hover:bg-indigo-300 transition-colors duration-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-indigo-500 to-purple-500 px-8 py-3 rounded-full font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 hover:scale-105 btn-glow">
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;