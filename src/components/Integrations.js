import React from 'react';

const Integrations = () => {
  const integrations = [
    { name: "Slack", icon: "💬", category: "Communication" },
    { name: "GitHub", icon: "🐙", category: "Development" },
    { name: "Figma", icon: "🎨", category: "Design" },
    { name: "Salesforce", icon: "☁️", category: "CRM" },
    { name: "Jira", icon: "📋", category: "Project Management" },
    { name: "Google Analytics", icon: "📊", category: "Analytics" },
    { name: "Stripe", icon: "💳", category: "Payments" },
    { name: "AWS", icon: "☁️", category: "Cloud" }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="inline-block bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
          INTEGRATIONS
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
          Connect Your Favorite Tools
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
          Seamlessly integrate with 100+ popular tools and platforms to create a unified workflow 
          that works exactly how your team does.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {integrations.map((integration, index) => (
            <div 
              key={index} 
              className="group p-6 glass rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-110"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {integration.icon}
              </div>
              <h4 className="font-semibold group-hover:text-cyan-400 transition-colors duration-300">
                {integration.name}
              </h4>
              <p className="text-sm text-gray-400 mt-1 group-hover:text-gray-300 transition-colors duration-300">
                {integration.category}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <button className="bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-3 rounded-full font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 hover:scale-105 btn-glow">
            View All Integrations
          </button>
        </div>
      </div>
    </section>
  );
};

export default Integrations;