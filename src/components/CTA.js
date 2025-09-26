import React from 'react';

const CTA = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl animate-float" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-rainbow">
          Ready to Transform Your Business?
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Join thousands of teams who have already revolutionized their workflow with Nexus AI. 
          Start your free trial today and experience the future of business intelligence.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="bg-gradient-to-r from-indigo-500 to-purple-500 px-8 py-4 rounded-full text-lg font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 hover:scale-105 btn-glow group">
            <span>Start Free Trial - No Credit Card Required</span>
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">🚀</span>
          </button>
          <button className="border border-white/30 px-8 py-4 rounded-full text-lg font-semibold glass hover:bg-white/10 transition-all duration-300 group">
            <span className="mr-2 inline-block transition-transform group-hover:scale-110">📅</span>
            Schedule a Demo
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-400">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
            <span>14-day free trial</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <span>No setup fees</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            <span>Cancel anytime</span>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-gray-400 mb-6">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {['🏢 TechCorp', '🚀 StartupXYZ', '🔬 InnovateLabs', '💼 BusinessPro', '🏛️ Enterprise Inc'].map((company, idx) => (
              <div key={idx} className="text-lg font-semibold hover:opacity-100 transition-opacity duration-300">
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;