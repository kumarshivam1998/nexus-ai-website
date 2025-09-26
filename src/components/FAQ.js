import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How does the AI-powered analytics work?",
      answer: "Our AI engine processes your data using advanced machine learning algorithms to identify patterns, predict trends, and generate actionable insights. It continuously learns from your data to provide increasingly accurate recommendations."
    },
    {
      question: "Can I integrate Nexus AI with my existing tools?",
      answer: "Absolutely! Nexus AI offers 100+ pre-built integrations with popular tools like Slack, Salesforce, Google Analytics, and more. Our robust API also allows for custom integrations with any system."
    },
    {
      question: "Is my data secure?",
      answer: "Security is our top priority. We use bank-level encryption, comply with SOC 2 Type II standards, and offer features like SSO, audit logs, and data residency options for enterprise customers."
    },
    {
      question: "What kind of support do you offer?",
      answer: "We provide 24/7 email support for all users, priority chat support for Pro users, and dedicated account management with phone support for Enterprise customers. We also offer comprehensive documentation and video tutorials."
    },
    {
      question: "Can I customize the dashboards?",
      answer: "Yes! Our drag-and-drop dashboard builder allows you to create fully customized dashboards with widgets, charts, and metrics that matter most to your business. You can also set up automated reports and alerts."
    },
    {
      question: "Do you offer a free trial?",
      answer: "We offer a 14-day free trial of our Professional plan with no credit card required. You can also use our Starter plan for free forever, which includes basic features for up to 3 team members."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            FAQ
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-400">
            Everything you need to know about Nexus AI and how it can transform your business.
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`glass rounded-xl transition-all duration-300 ${
                openIndex === index ? 'bg-white/10 border-orange-500/30' : 'hover:bg-white/10'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between group"
              >
                <h3 className="text-xl font-semibold text-orange-400 group-hover:text-orange-300 transition-colors duration-300">
                  {faq.question}
                </h3>
                <div className={`text-2xl text-orange-400 transition-transform duration-300 ${
                  openIndex === index ? 'rotate-45' : 'rotate-0 group-hover:scale-110'
                }`}>
                  +
                </div>
              </button>
              
              <div className={`overflow-hidden transition-all duration-500 ${
                openIndex === index ? 'max-h-96 pb-6' : 'max-h-0'
              }`}>
                <div className="px-6">
                  <p className="text-gray-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 mb-6">
            Still have questions? We're here to help!
          </p>
          <button className="bg-gradient-to-r from-orange-500 to-red-500 px-8 py-3 rounded-full font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 hover:scale-105 btn-glow">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;