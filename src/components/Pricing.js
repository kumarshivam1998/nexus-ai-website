import React from 'react';

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for small teams getting started",
      features: ["Up to 3 team members", "Basic analytics", "5GB storage", "Email support", "Core integrations"],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Professional",
      price: "$29",
      description: "Ideal for growing teams that need more power",
      features: ["Up to 25 team members", "Advanced analytics", "100GB storage", "Priority support", "All integrations", "Custom dashboards", "API access"],
      cta: "Start Free Trial",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large organizations with specific needs",
      features: ["Unlimited team members", "Enterprise analytics", "Unlimited storage", "24/7 dedicated support", "Custom integrations", "Advanced security", "SLA guarantee"],
      cta: "Contact Sales",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            PRICING
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Start free and scale with flexible plans designed to grow with your team. 
            No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative p-8 rounded-2xl border transition-all duration-500 hover:scale-105 ${
                plan.popular 
                  ? 'bg-gradient-to-b from-indigo-500/20 to-purple-500/20 border-indigo-500/50 scale-105' 
                  : 'glass border-white/10 hover:bg-white/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-semibold animate-pulse-glow">
                  Most Popular
                </div>
              )}
              
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                <div className="text-4xl font-black mb-2 gradient-text">
                  {plan.price}
                  {plan.price !== "Custom" && plan.price !== "Free" && (
                    <span className="text-lg font-normal text-gray-400">/month</span>
                  )}
                </div>
                <p className="text-gray-400 mb-8">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white btn-glow'
                  : 'glass text-white border border-white/20 hover:bg-white/20'
              }`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;