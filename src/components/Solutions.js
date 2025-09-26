import React from 'react';

const Solutions = () => {
  const useCases = [
    {
      title: "Marketing Teams",
      description: "Optimize campaigns with AI-driven insights and real-time performance tracking.",
      features: ["Campaign Analytics", "A/B Testing", "Customer Segmentation", "ROI Tracking"],
      icon: "📈",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      title: "Product Teams",
      description: "Accelerate product development with data-driven decision making and user feedback analysis.",
      features: ["User Journey Mapping", "Feature Impact Analysis", "Feedback Processing", "Product Metrics"],
      icon: "🚀",
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      title: "Sales Teams",
      description: "Boost conversion rates with predictive analytics and automated lead scoring.",
      features: ["Lead Scoring", "Pipeline Analysis", "Performance Tracking", "Revenue Forecasting"],
      icon: "💼",
      gradient: "from-blue-500 to-cyan-500"
    }
  ];

  return (
    <section id="solutions" className="py-20 px-4 bg-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-pink-500/20 text-pink-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            SOLUTIONS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-rainbow">
            Tailored for Every Team
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Whether you're in marketing, product, or sales, our platform adapts to your unique needs 
            and workflows to deliver maximum value.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div 
              key={index} 
              className="group p-8 glass rounded-2xl hover:bg-white/10 transition-all duration-500 hover:scale-105 relative overflow-hidden"
            >
              {/* Animated background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon with glow effect */}
                <div className="relative mb-6">
                  <div className={`absolute inset-0 bg-gradient-to-r ${useCase.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                  <div className={`relative text-4xl bg-gradient-to-r ${useCase.gradient} bg-clip-text text-transparent p-4 rounded-2xl glass`}>
                    {useCase.icon}
                  </div>
                </div>
                
                {/* Title */}
                <h3 className="text-2xl font-bold mb-4 group-hover:text-pink-400 transition-colors duration-300">
                  {useCase.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-300 mb-6 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  {useCase.description}
                </p>
                
                {/* Features List */}
                <div className="space-y-3 mb-6">
                  {useCase.features.map((feature, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-center space-x-3 group/feature"
                      style={{ animationDelay: `${idx * 0.1}s` }}
                    >
                      <div className={`w-6 h-6 bg-gradient-to-r ${useCase.gradient} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <span className="text-white text-xs font-bold">✓</span>
                      </div>
                      <span className="text-gray-300 group-hover/feature:text-white transition-colors duration-300">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
                
                {/* CTA Button */}
                <button className={`w-full py-3 bg-gradient-to-r ${useCase.gradient}/20 border border-current/30 rounded-lg hover:${useCase.gradient}/30 transition-all duration-300 font-semibold group-hover:scale-105`}>
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
          {[
            { number: "10K+", label: "Teams Using Our Platform", icon: "👥" },
            { number: "40%", label: "Average Productivity Increase", icon: "📊" },
            { number: "24/7", label: "Customer Support Available", icon: "🛟" }
          ].map((stat, idx) => (
            <div key={idx} className="text-center p-6 glass rounded-xl hover:bg-white/10 transition-all duration-300 group">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-indigo-400 mb-2 group-hover:text-indigo-300 transition-colors duration-300">
                {stat.number}
              </div>
              <div className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;