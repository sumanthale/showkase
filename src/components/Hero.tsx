import { Sparkles, Play, ArrowDown } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse-glow"
          style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-glow animation-delay-400"
          style={{ transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)` }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-cyan-400/10 rounded-full blur-3xl animate-pulse-glow animation-delay-800"
          style={{ transform: `translate(-50%, -50%) translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)` }}
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(236, 72, 153, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px'
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse-glow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 4}s`,
              opacity: Math.random() * 0.5 + 0.3
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 text-center">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-white/10 text-white text-sm font-medium mb-10 hover:border-pink-500/30 transition-all duration-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Sparkles size={18} className="text-pink-400 animate-pulse-glow" />
          <span className="font-semibold">10+ Years of Creative Excellence</span>
        </div>

        {/* Main headline */}
        <h1
          className={`text-6xl md:text-8xl lg:text-9xl font-bold mb-8 tracking-tight leading-[0.95] transition-all duration-1000 animation-delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <span className="text-white text-glow-white">Where Brands</span>
          <br />
          <span className="gradient-text text-glow-pink animate-gradient">
            Meet Stardom
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className={`text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed font-light transition-all duration-1000 animation-delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          Turning creativity into spectacle. We craft unforgettable experiences that dominate screens, stages, and social feeds.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-6 mb-20 transition-all duration-1000 animation-delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <a
            href="#contact"
            className="group relative px-10 py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white text-lg font-bold rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/50 hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              Let's Create Magic
              <Sparkles size={20} className="group-hover:rotate-180 transition-transform duration-500" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </a>

          <a
            href="#work"
            className="group px-10 py-5 glass text-white text-lg font-bold rounded-full border border-white/10 hover:border-pink-500/50 transition-all duration-300 flex items-center gap-2"
          >
            <Play size={20} className="group-hover:scale-110 transition-transform" />
            Watch Showreel
          </a>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto transition-all duration-1000 animation-delay-800 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {[
            { number: '10+', label: 'Years of Excellence', gradient: 'from-pink-500 to-purple-500' },
            { number: '500+', label: 'Iconic Projects', gradient: 'from-purple-500 to-cyan-400' },
            { number: '200+', label: 'Global Clients', gradient: 'from-cyan-400 to-pink-500' },
            { number: '50+', label: 'Industry Awards', gradient: 'from-pink-500 to-purple-500' }
          ].map((stat, index) => (
            <div
              key={index}
              className="group text-center cursor-pointer hover-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`text-5xl md:text-6xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300`}>
                {stat.number}
              </div>
              <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-bounce">
        <span className="text-xs text-gray-400 font-medium tracking-wider uppercase">Scroll to Explore</span>
        <ArrowDown size={20} className="text-pink-500" />
      </div>
    </section>
  );
}
