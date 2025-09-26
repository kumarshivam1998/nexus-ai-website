import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "VP of Engineering at TechCorp",
      image: "👩‍💼",
      content: "Nexus AI has revolutionized how our team approaches data analysis. We've seen a 300% increase in productivity since implementing their platform."
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO at StartupXYZ",
      image: "👨‍💻",
      content: "The AI-powered insights have helped us make better decisions faster. It's like having a data scientist on every project."
    },
    {
      name: "Dr. Emily Watson",
      role: "Research Director at InnovateLabs",
      image: "👩‍🔬",
      content: "The collaboration features are outstanding. Our remote team feels more connected than ever, and our project delivery has improved by 40%."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-20 px-4 bg-white/5">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
          TESTIMONIALS
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
          Loved by Teams Worldwide
        </h2>
        <p className="text-xl text-gray-400 mb-12">
          See what industry leaders are saying about their experience with Nexus AI.
        </p>

        <div className="relative overflow-hidden rounded-2xl glass p-8">
          <div className="relative min-h-48">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-all duration-500 ${
                  index === currentTestimonial 
                    ? 'opacity-100 translate-x-0 relative' 
                    : 'opacity-0 translate-x-full absolute inset-0 p-8'
                }`}
              >
                <div className="text-4xl mb-6 animate-bounce-slow">{testimonial.image}</div>
                <blockquote className="text-xl text-gray-300 mb-6 italic leading-relaxed">
                  "{testimonial.content}"
                </blockquote>
                <div>
                  <div className="font-semibold text-lg text-white">{testimonial.name}</div>
                  <div className="text-gray-400">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial ? 'bg-yellow-400 scale-125' : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;