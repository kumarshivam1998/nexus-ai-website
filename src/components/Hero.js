import React, { useState, useEffect, useRef } from 'react';

const Hero = () => {
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef(null);

  const stats = [
    { label: "Active Users", value: 50000, suffix: "+" },
    { label: "Data Points Processed", value: 2.5, suffix: "B+" },
    { label: "Time Saved Daily", value: 4.2, suffix: "hrs" },
    { label: "Client Satisfaction", value: 99, suffix: "%" }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, []);

  const AnimatedCounter = ({ end, duration = 2000, suffix = "" }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!statsVisible) return;

      let startTime = null;
      const animate = (currentTime) => {
        if (startTime === null) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, [statsVisible, end, duration]);

    return <span>{count}{suffix}</span>;
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="text-center max-w-4xl mx-auto">
        {/* Announcement Badge */}
        <div className="inline-flex items-center space-x-2 bg-green-500/20 border border-green-500/30 rounded-full px-4 py-2 mb-8 animate-fade-in-up">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-sm font-medium">New: Advanced AI Analytics Dashboard Released</span>
        </div>
        
        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Transform Your
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent block animate-gradient-shift">
            Business Intelligence
          </span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Harness the power of AI to unlock insights from your data, automate workflows, 
          and drive unprecedented growth with our next-generation analytics platform.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <button className="bg-gradient-to-r from-indigo-500 to-purple-500 px-8 py-4 rounded-full text-lg font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 hover:scale-105 btn-glow group">
            Start Free Trial
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
          </button>
          <button className="border border-white/30 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm glass group">
            <span className="mr-2 inline-block transition-transform group-hover:scale-110">▶</span>
            Watch Demo
          </button>
        </div>

        {/* Stats Section */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-indigo-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-purple-500/10 rounded-full blur-xl animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-1/3 right-10 w-16 h-16 bg-blue-500/10 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/4 w-12 h-12 bg-pink-500/10 rounded-full blur-xl animate-float" style={{ animationDelay: '4s' }} />
      </div>
    </section>
  );
};

export default Hero;