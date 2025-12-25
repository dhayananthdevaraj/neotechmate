import { Code2, Mail, Phone, MapPin, Menu, X, Truck, CheckCircle, Shield, Cloud, Download, FileText, Cpu, Database, Server, ChevronLeft, ChevronRight, Sparkles, Zap, TrendingUp, Play, Pause, ArrowRight, Star } from 'lucide-react';
import { useState, useEffect, useCallback, useRef } from 'react';

// Section Transition Component
function SectionDivider({ variant = 'wave' }) {
  if (variant === 'wave') {
    return (
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-24" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            className="fill-current text-gray-800 opacity-30 animate-wave-slow" />
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            className="fill-current text-gray-800 opacity-50 animate-wave" />
        </svg>
      </div>
    );
  }
  
  return (
    <div className="absolute bottom-0 left-0 w-full h-px">
      <div className="w-full h-full bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50 animate-pulse-slow" />
    </div>
  );
}

// Enhanced Features Carousel
function FeaturesCarousel() {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [direction, setDirection] = useState('next');

  const features = [
    {
      icon: Truck,
      title: 'Trip Management',
      desc: 'Track and manage lorry trips in real-time with automated scheduling and route optimization.',
      color: 'from-blue-400 to-cyan-500',
      accentColor: 'blue',
      details: [
        'Real-time GPS tracking',
        'Automated route optimization',
        'Trip scheduling & dispatch',
        'Driver assignment',
        'Fuel consumption tracking'
      ]
    },
    {
      icon: Database,
      title: 'Crusher Operations',
      desc: 'Complete crusher management with material tracking, production logs, and quality control.',
      color: 'from-purple-400 to-pink-500',
      accentColor: 'purple',
      details: [
        'Material tracking',
        'Production logs',
        'Quality control checks',
        'Inventory management',
        'Equipment monitoring'
      ]
    },
    {
      icon: FileText,
      title: 'Invoice Management',
      desc: 'Automated invoicing with customizable templates and payment tracking.',
      color: 'from-green-400 to-emerald-500',
      accentColor: 'green',
      details: [
        'Automated invoice generation',
        'Customizable templates',
        'Payment tracking',
        'Tax calculations',
        'Financial reporting'
      ]
    },
    {
      icon: Server,
      title: 'Customer CRM',
      desc: 'Manage customer relationships with comprehensive contact and transaction history.',
      color: 'from-orange-400 to-red-500',
      accentColor: 'orange',
      details: [
        'Contact management',
        'Transaction history',
        'Customer segmentation',
        'Communication logs',
        'Sales analytics'
      ]
    }
  ];

  const nextFeature = useCallback(() => {
    setDirection('next');
    setCurrentFeature((prev) => (prev + 1) % features.length);
  }, [features.length]);

  const prevFeature = () => {
    setDirection('prev');
    setCurrentFeature((prev) => (prev - 1 + features.length) % features.length);
  };

  const goToFeature = (index) => {
    setDirection(index > currentFeature ? 'next' : 'prev');
    setCurrentFeature(index);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const intervalId = setInterval(() => nextFeature(), 4000);
    return () => clearInterval(intervalId);
  }, [isAutoPlaying, nextFeature]);

  return (
    <div className="relative animate-slide-up" style={{ animationDelay: '200ms' }}>
      <div className="bg-gradient-to-br from-gray-900/95 to-gray-800/95 rounded-3xl border border-gray-700/50 overflow-hidden backdrop-blur-sm hover:border-blue-500/50 transition-all duration-700 hover:shadow-2xl hover:shadow-blue-500/20">
        <div className="grid md:grid-cols-2 gap-0 min-h-[500px]">
          <div className="p-8 md:p-12 flex flex-col justify-center relative overflow-hidden">
            {features.map((feature, index) => (
              <div key={index}
                className={`transition-all duration-700 ease-in-out ${
                  index === currentFeature
                    ? 'opacity-100 translate-x-0 relative'
                    : direction === 'next'
                    ? 'opacity-0 -translate-x-full absolute inset-0 pointer-events-none'
                    : 'opacity-0 translate-x-full absolute inset-0 pointer-events-none'
                }`}
              >
                <div className={`bg-gradient-to-br ${feature.color} p-4 rounded-2xl w-fit mb-6 shadow-lg animate-float hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 animate-shimmer">{feature.title}</h3>
                <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed">{feature.desc}</p>
                <div className="space-y-3">
                  {feature.details.map((detail, idx) => (
                    <div key={idx}
                      className={`flex items-center space-x-3 transition-all duration-500 hover:translate-x-2 ${
                        index === currentFeature ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                      }`}
                      style={{ transitionDelay: index === currentFeature ? `${idx * 100}ms` : '0ms' }}
                    >
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 animate-scale-in" 
                        style={{ animationDelay: `${idx * 50}ms` }} />
                      <span className="text-gray-300 text-sm md:text-base">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8 md:p-12 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute w-64 h-64 rounded-full opacity-20 blur-3xl animate-float-slow"
                style={{
                  background: 'radial-gradient(circle, rgba(59, 130, 246, 0.6) 0%, transparent 70%)',
                  top: '-10%', right: '-5%', animationDuration: '8s'
                }}
              />
              <div className="absolute w-80 h-80 rounded-full opacity-15 blur-3xl animate-float-slow"
                style={{
                  background: 'radial-gradient(circle, rgba(168, 85, 247, 0.6) 0%, transparent 70%)',
                  bottom: '-15%', left: '-10%', animationDuration: '10s', animationDelay: '2s'
                }}
              />
              {[...Array(20)].map((_, i) => (
                <div key={`star-${i}`}
                  className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`
                  }}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6 md:gap-8 relative z-10 w-full max-w-md">
              {features.map((feature, index) => (
                <div key={index} className={`transition-all duration-700 ${
                  index === currentFeature ? 'scale-110 opacity-100' : 'scale-90 opacity-40'
                }`}>
                  <button className={`w-full aspect-square bg-gradient-to-br ${feature.color} p-8 rounded-3xl hover:scale-110 transition-all duration-500 cursor-pointer shadow-lg hover:shadow-2xl group relative overflow-hidden`}
                    onClick={() => goToFeature(index)}>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300 animate-shimmer" />
                    <feature.icon className="h-full w-full text-white relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                  </button>
                </div>
              ))}
            </div>

            <div className="absolute bottom-8 right-8 z-20">
              <div className="relative w-20 h-20 animate-spin-slow">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="3" fill="none" className="text-gray-700" />
                  <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="3" fill="none"
                    strokeDasharray={`${2 * Math.PI * 36}`}
                    strokeDashoffset={`${2 * Math.PI * 36 * (1 - (currentFeature + 1) / features.length)}`}
                    className="text-blue-500 transition-all duration-700" strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{currentFeature + 1}/{features.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-6 flex items-center space-x-3 z-20">
          <button onClick={prevFeature} className="glass-button-enhanced p-2.5 rounded-xl transition-all hover:scale-110 hover:rotate-12">
            <ChevronLeft className="h-5 w-5 text-white" />
          </button>
          <div className="flex gap-2">
            {features.map((_, index) => (
              <button key={index} onClick={() => goToFeature(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentFeature ? 'w-8 bg-blue-500 shadow-lg shadow-blue-500/50' : 'w-2 bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
          <button onClick={nextFeature} className="glass-button-enhanced p-2.5 rounded-xl transition-all hover:scale-110 hover:-rotate-12">
            <ChevronRight className="h-5 w-5 text-white" />
          </button>
          <button onClick={() => setIsAutoPlaying(!isAutoPlaying)} className="glass-button-enhanced p-2.5 rounded-xl transition-all hover:scale-110">
            {isAutoPlaying ? <Pause className="h-5 w-5 text-white" /> : <Play className="h-5 w-5 text-white" />}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {features.map((feature, index) => (
          <button key={index} onClick={() => goToFeature(index)}
            className={`p-5 rounded-2xl border-2 transition-all duration-500 bg-gray-900/50 backdrop-blur-sm hover:scale-110 hover:-translate-y-2 ${
              index === currentFeature
                ? 'border-blue-500 shadow-2xl shadow-blue-500/50 scale-105'
                : 'border-gray-700/50 hover:border-blue-400'
            }`}
          >
            <div className={`bg-gradient-to-br ${feature.color} p-3.5 rounded-2xl w-fit mb-3 mx-auto transition-transform shadow-lg ${
              index === currentFeature ? 'scale-110 animate-bounce-soft' : 'scale-100'
            }`}>
              <feature.icon className="h-7 w-7 text-white" />
            </div>
            <h4 className="text-white font-semibold text-sm">{feature.title}</h4>
          </button>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const screenshots = [
    { title: "Dashboard", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=800&fit=crop" },
    { title: "Trip Management", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=800&fit=crop" },
    { title: "Analytics", image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=400&h=800&fit=crop" }
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          entry.target.classList.add('section-visible');
        }
      }),
      { threshold: 0.15, rootMargin: '-50px' }
    );
    
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % screenshots.length);
  }, [screenshots.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  useEffect(() => {
    const intervalId = setInterval(() => nextSlide(), 3000);
    return () => clearInterval(intervalId);
  }, [nextSlide]);

  const isVisible = (sectionId) => visibleSections.has(sectionId);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-850 to-gray-800 overflow-x-hidden relative">
      {/* Enhanced Cursor Effect */}
      <div className="cursor-glow" style={{
        left: `${mousePosition.x}px`,
        top: `${mousePosition.y}px`,
      }} />

      {/* Global Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float-slow"
          style={{ transform: `translate(${scrollY * 0.05}px, ${scrollY * 0.1}px)` }}
        />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float-slow"
          style={{ transform: `translate(${-scrollY * 0.03}px, ${-scrollY * 0.08}px)`, animationDelay: '2s' }}
        />
        <div className="absolute top-1/4 right-1/3 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDuration: '12s' }}
        />
        <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDuration: '15s', animationDelay: '3s' }}
        />
        
        {/* Floating Particles */}
        {[...Array(50)].map((_, i) => (
          <div key={`particle-${i}`}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${20 + Math.random() * 30}s`
            }}
          />
        ))}

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            transform: `translateY(${scrollY * 0.02}px)`
          }} />
        </div>
      </div>

      {/* Enhanced Header */}
      <header className="glass-nav-enhanced sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center group cursor-pointer">
              <div className="relative">
                <Code2 className="h-8 w-8 text-blue-500 transition-all duration-500 group-hover:rotate-180 group-hover:scale-125" />
                <div className="absolute inset-0 bg-blue-500 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              </div>
              <span className="ml-2 text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-500 transition-all duration-300">
                Neo Techmate
              </span>
            </div>

            <div className="hidden md:flex space-x-8">
              {['Home', 'Products', 'Features', 'About', 'Contact'].map((item, index) => (
                <a key={item} href={`#${item.toLowerCase()}`}
                  className="nav-link-enhanced"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {item}
                  <span className="nav-underline" />
                </a>
              ))}
            </div>

            <button className="md:hidden text-white transition-all duration-300 hover:scale-125 hover:rotate-90"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2 animate-slide-down">
              {['Home', 'Products', 'Features', 'About', 'Contact'].map((item, index) => (
                <a key={item} href={`#${item.toLowerCase()}`}
                  className="block py-2 text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-4 animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* Ultra-Enhanced Hero Section */}
      <section id="home" className="section-transition pt-16 pb-24 relative overflow-hidden">
        {/* Enhanced Particle Network */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(40)].map((_, i) => (
            <div key={`hero-particle-${i}`}
              className="absolute w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-float-particle opacity-60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${15 + Math.random() * 25}s`
              }}
            />
          ))}
          {[...Array(15)].map((_, i) => (
            <div key={`hero-shape-${i}`}
              className="absolute border-2 border-purple-500/30 animate-rotate-slow hover:border-blue-500/50 transition-colors"
              style={{
                width: `${40 + Math.random() * 80}px`,
                height: `${40 + Math.random() * 80}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${10 + Math.random() * 20}s`,
                borderRadius: Math.random() > 0.5 ? '50%' : '20%'
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 glass-badge px-5 py-2.5 rounded-full mb-8 animate-fade-in-down"
              style={{ animationDelay: '100ms' }}
            >
              <Cpu className="h-4 w-4 text-blue-400 animate-pulse" />
              <span className="text-sm text-gray-200 font-medium">Innovative Software Solutions</span>
              <Sparkles className="h-4 w-4 text-purple-400 animate-pulse" style={{ animationDelay: '500ms' }} />
            </div>
            
            <h1 className="hero-title mb-4"
              style={{ animationDelay: '200ms' }}
            >
              Transforming Logistics with
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient-shift">
                Intelligent Software
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-fade-in-up font-light"
              style={{ animationDelay: '300ms' }}
            >
              Neo Techmate builds powerful logistics management solutions that drive efficiency and growth for transportation and fleet businesses.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
              style={{ animationDelay: '400ms' }}
            >
              <button
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="cta-button-primary group"
              >
                <span className="flex items-center justify-center">
                  Explore Luma360
                  <Zap className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:rotate-12 transition-all" />
                </span>
                <div className="button-glow" />
              </button>
              <a href="#contact" className="cta-button-secondary group">
                <span className="flex items-center justify-center">
                  Request Demo
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-6 max-w-3xl mx-auto">
              {[
                { icon: Shield, label: 'Secure', color: 'blue', delay: '500ms' },
                { icon: Cloud, label: 'Cloud-Based', color: 'purple', delay: '600ms' },
                { icon: Server, label: 'Scalable', color: 'cyan', delay: '700ms' }
              ].map((item, index) => (
                <div key={index}
                  className="feature-card animate-scale-in"
                  style={{ animationDelay: item.delay }}
                >
                  <div className={`feature-icon bg-gradient-to-br from-${item.color}-500 to-${item.color}-600`}>
                    <item.icon className="h-7 w-7 text-white" />
                  </div>
                  <p className="text-sm font-medium text-gray-200 mt-3">{item.label}</p>
                  <div className="feature-glow" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce-soft">
          <div className="scroll-indicator">
            <div className="scroll-dot" />
          </div>
        </div>

        <SectionDivider variant="wave" />
      </section>

      {/* Products Section with Enhanced Transitions */}
      <section id="products" className="section-transition py-20 relative overflow-hidden">
        {/* Massive LUMA360 Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="massive-text"
            style={{
              transform: `translateY(${scrollY * 0.02}px) rotate(-3deg)`,
            }}
          >
            LUMA360
          </div>
        </div>

        {/* Enhanced Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-[600px] h-[600px] rounded-full opacity-10 blur-3xl animate-float-slow"
            style={{
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.5) 0%, transparent 70%)',
              top: '-15%', right: '-10%', animationDuration: '20s'
            }}
          />
          <div className="absolute w-[500px] h-[500px] rounded-full opacity-15 blur-3xl animate-float-slow"
            style={{
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.5) 0%, transparent 70%)',
              bottom: '-10%', left: '-10%', animationDuration: '25s', animationDelay: '5s'
            }}
          />
          
          {[Truck, Server, Database, FileText].map((Icon, i) => (
            <div key={i} className="absolute opacity-5 animate-float-slow"
              style={{
                [i % 2 === 0 ? 'top' : 'bottom']: `${20 + i * 15}%`,
                [i % 2 === 0 ? 'left' : 'right']: `${10 + i * 5}%`,
                animationDuration: `${15 + i * 3}s`,
                animationDelay: `${i}s`
              }}
            >
              <Icon className={`h-${24 + i * 8} w-${24 + i * 8} text-blue-400`} />
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="section-title animate-slide-up">Our Product</h2>
            <p className="section-subtitle animate-slide-up" style={{ animationDelay: '100ms' }}>
              Complete logistics management solution
            </p>
          </div>

          <div className="product-card animate-scale-in" style={{ animationDelay: '200ms' }}>
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-8 md:p-12">
                <div className="flex items-center space-x-4 mb-8 group">
                  <div className="product-icon-wrapper">
                    <Truck className="h-10 w-10 text-white" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-300">
                      Luma360
                    </h3>
                    <p className="text-blue-300 font-medium">Comprehensive Lorry Management System</p>
                  </div>
                </div>
                
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  A complete fleet management solution designed specifically for logistics companies. 
                  Manage trips, crusher operations, customers, payments, and invoices all in one platform.
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { text: 'Trip Management', icon: Truck },
                    { text: 'Crusher Operations', icon: Database },
                    { text: 'Customer CRM', icon: Server },
                    { text: 'Payment Tracking', icon: FileText }
                  ].map((item, index) => (
                    <div key={index} className="feature-item animate-slide-right"
                      style={{ animationDelay: `${index * 100}ms` }}>
                      <item.icon className="h-5 w-5 text-blue-400 mr-2" />
                      <span className="text-gray-300">{item.text}</span>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-4">
                  <a href="#contact" className="cta-button-primary w-full flex items-center justify-center">
                    <Download className="h-5 w-5 mr-2" />
                    <span>Request Demo</span>
                    <div className="button-glow" />
                  </a>
                  <a href="#features" className="cta-button-secondary w-full flex items-center justify-center">
                    <FileText className="h-5 w-5 mr-2" />
                    <span>View Features</span>
                  </a>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-900/30 to-gray-900 p-8 md:p-12 flex items-center justify-center relative overflow-hidden">
                <div className="phone-mockup-wrapper">
                  <div className="phone-mockup">
                    <div className="phone-notch" />
                    <div className="phone-screen">
                      {screenshots.map((screenshot, index) => (
                        <div key={index}
                          className={`screenshot ${index === currentSlide ? 'active' : ''}`}
                        >
                          <img src={screenshot.image} alt={screenshot.title} className="w-full h-full object-cover" />
                        </div>
                      ))}
                      
                      <div className="screenshot-controls">
                        <button onClick={prevSlide} className="screenshot-btn">
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <div className="flex gap-2">
                          {screenshots.map((_, index) => (
                            <button key={index} onClick={() => setCurrentSlide(index)}
                              className={`screenshot-indicator ${index === currentSlide ? 'active' : ''}`}
                            />
                          ))}
                        </div>
                        <button onClick={nextSlide} className="screenshot-btn">
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <div className="screenshot-title">
                        {screenshots[currentSlide].title}
                      </div>
                    </div>
                    <div className="phone-home-bar" />
                  </div>
                  <div className="phone-power-btn" />
                  <div className="phone-volume-btn top" />
                  <div className="phone-volume-btn bottom" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <SectionDivider variant="line" />
      </section>

      {/* Enhanced Features Section */}
      <section id="features" className="section-transition py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="section-title animate-slide-up">Powerful Features</h2>
            <p className="section-subtitle animate-slide-up" style={{ animationDelay: '100ms' }}>
              Designed for efficiency, built for performance
            </p>
          </div>

          <FeaturesCarousel />

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: 'Secure & Reliable', desc: 'Enterprise-grade security with data encryption and regular backups.', color: 'blue' },
              { icon: Cloud, title: 'Cloud-Based', desc: 'Access from anywhere, anytime with our secure cloud infrastructure.', color: 'purple' },
              { icon: Server, title: 'Scalable Architecture', desc: 'Grow your operations without worrying about system limitations.', color: 'cyan' }
            ].map((feature, index) => (
              <div key={index}
                className="feature-benefit-card animate-scale-in"
                style={{ animationDelay: `${index * 100 + 400}ms` }}
              >
                <div className={`feature-benefit-icon bg-gradient-to-br from-${feature.color}-500 to-${feature.color}-600`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                <div className="feature-benefit-glow" />
              </div>
            ))}
          </div>
        </div>

        <SectionDivider variant="wave" />
      </section>

      {/* About Section */}
      <section id="about" className="section-transition py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-right">
              <h2 className="section-title text-left mb-8">About Neo Techmate</h2>
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                Founded on the principle of creating meaningful software solutions, Neo Techmate specializes 
                in developing logistics management applications that solve real-world problems for transportation businesses.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed mb-10">
                Our team combines technical expertise with deep industry knowledge to build products that 
                not only function flawlessly but also deliver tangible business value and user satisfaction.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '1', label: 'Specialized Product', icon: Star },
                  { value: '100+', label: 'Happy Clients', icon: TrendingUp },
                  { value: '99.9%', label: 'Uptime', icon: Shield },
                  { value: '24/7', label: 'Support', icon: Server }
                ].map((stat, index) => (
                  <div key={index} className="stat-card animate-scale-in"
                    style={{ animationDelay: `${index * 100}ms` }}>
                    <stat.icon className="h-6 w-6 text-blue-400 mb-2" />
                    <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="animate-slide-left">
              <div className="about-card">
                <div className="about-card-inner">
                  <Truck className="h-24 w-24 text-blue-500 mb-6 mx-auto animate-float" />
                  <h4 className="text-3xl font-bold text-white mb-3">Luma360</h4>
                  <p className="text-gray-300 mb-6 text-lg">Complete Logistics & Fleet Management Solution</p>
                </div>
                <div className="about-card-quote">
                  <p className="text-gray-300 italic text-center">
                    "Transforming logistics with specialized software solutions"
                  </p>
                </div>
                <div className="about-card-glow" />
              </div>
            </div>
          </div>
        </div>

        <SectionDivider variant="line" />
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-transition py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="section-title animate-slide-up">Get In Touch</h2>
            <p className="section-subtitle animate-slide-up" style={{ animationDelay: '100ms' }}>
              Interested in Luma360? Let's discuss how we can help your business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              {[
                { icon: Phone, title: 'Phone', content: '+91 6385255714' },
                { icon: Mail, title: 'Email', content: 'info@neotechmate.com' },
                { icon: MapPin, title: 'Address', content: 'Tech Park, Sector 62\nNoida, Uttar Pradesh 201301' }
              ].map((item, index) => (
                <div key={index} className="contact-item animate-slide-right"
                  style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="contact-icon">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-gray-300 whitespace-pre-line">{item.content}</p>
                  </div>
                </div>
              ))}

              <div className="contact-highlight animate-scale-in" style={{ animationDelay: '300ms' }}>
                <h4 className="text-lg font-bold text-white mb-3">Product Inquiry</h4>
                <div className="flex flex-col gap-2">
                  <span className="text-gray-300">Luma360 Demo</span>
                  <a href="mailto:luma360official@gmail.com" className="text-blue-400 hover:text-blue-300 transition-colors font-medium">
                    luma360official@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <form className="contact-form animate-slide-left">
              <div className="grid md:grid-cols-2 gap-6">
                {['name', 'company'].map((field) => (
                  <div key={field}>
                    <label htmlFor={field} className="form-label">
                      {field === 'name' ? 'Your Name' : 'Company'}
                    </label>
                    <input type="text" id={field} className="form-input"
                      placeholder={field === 'name' ? 'John Doe' : 'ABC Corporation'}
                    />
                  </div>
                ))}
              </div>
              <div>
                <label htmlFor="email" className="form-label">Email Address</label>
                <input type="email" id="email" className="form-input" placeholder="john@example.com" />
              </div>
              <div>
                <label htmlFor="message" className="form-label">Message</label>
                <textarea id="message" rows={4} className="form-input"
                  placeholder="Tell us about your requirements..."
                />
              </div>
              <button type="submit" className="cta-button-primary w-full">
                <span className="flex items-center justify-center">
                  Request Demo
                  <TrendingUp className="ml-2 h-5 w-5" />
                </span>
                <div className="button-glow" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gray-900/50 border-t border-gray-800/50 py-12 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="animate-fade-in">
              <div className="flex items-center mb-6 group cursor-pointer">
                <Code2 className="h-8 w-8 text-blue-500 group-hover:rotate-180 transition-transform duration-500" />
                <span className="ml-3 text-xl font-bold text-white">Neo Techmate</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Building specialized software solutions that transform logistics and empower businesses.
              </p>
              <div className="flex space-x-4">
                {[1, 2, 3].map((i) => (
                  <a key={i} href="#" className="social-link">
                    <Star className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            {[
              { title: 'Product', links: ['Luma360', 'Features'] },
              { title: 'Company', links: ['About Us', 'Contact'] },
              { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Data Protection'] }
            ].map((col, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${(index + 1) * 100}ms` }}>
                <h4 className="footer-title">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="footer-link">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-center text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Neo Techmate. All rights reserved. | Crafted with ❤️
            </p>
          </div>
        </div>
      </footer>

      <style>{`
        /* Core Animations */
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(60px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideRight {
          from { opacity: 0; transform: translateX(-60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes floatSlow {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(20px, -20px); }
          50% { transform: translate(-15px, -40px); }
          75% { transform: translate(-20px, -20px); }
        }
        
        @keyframes rotateSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes pulseSlow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        
        @keyframes wave {
          0% { transform: translateX(0) translateY(0); }
          50% { transform: translateX(-25%) translateY(-10px); }
          100% { transform: translateX(-50%) translateY(0); }
        }
        
        @keyframes waveSlow {
          0% { transform: translateX(0) translateY(0); }
          50% { transform: translateX(-15%) translateY(-5px); }
          100% { transform: translateX(-30%) translateY(0); }
        }
        
        @keyframes scroll {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(12px); opacity: 0; }
        }
        
        @keyframes bounceSoft {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes floatParticle {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translate(50px, -800px) rotate(360deg); opacity: 0; }
        }

        /* Animation Classes */
        .animate-fade-in { animation: fadeIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards; opacity: 0; }
        .animate-fade-in-up { animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards; opacity: 0; }
        .animate-fade-in-down { animation: fadeInDown 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards; opacity: 0; }
        .animate-slide-up { animation: slideUp 1s cubic-bezier(0.4, 0, 0.2, 1) forwards; opacity: 0; }
        .animate-slide-down { animation: slideDown 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards; opacity: 0; }
        .animate-slide-right { animation: slideRight 1s cubic-bezier(0.4, 0, 0.2, 1) forwards; opacity: 0; }
        .animate-slide-left { animation: slideLeft 1s cubic-bezier(0.4, 0, 0.2, 1) forwards; opacity: 0; }
        .animate-scale-in { animation: scaleIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards; opacity: 0; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-float-slow { animation: floatSlow 8s ease-in-out infinite; }
        .animate-rotate-slow { animation: rotateSlow 20s linear infinite; }
        .animate-pulse-slow { animation: pulseSlow 4s ease-in-out infinite; }
        .animate-gradient { background-size: 200% 200%; animation: gradient 3s ease infinite; }
        .animate-gradient-shift { background-size: 400% 400%; animation: gradientShift 6s ease infinite; }
        .animate-shimmer { animation: shimmer 3s linear infinite; }
        .animate-wave { animation: wave 10s ease-in-out infinite; }
        .animate-wave-slow { animation: waveSlow 15s ease-in-out infinite; }
        .animate-scroll { animation: scroll 2s ease-in-out infinite; }
        .animate-bounce-soft { animation: bounceSoft 2s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 3s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 8s linear infinite; }
        .animate-float-particle { animation: floatParticle 25s linear infinite; }

        /* Section Transitions */
        .section-transition {
          transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .section-transition.section-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Custom Colors */
        .bg-gray-850 { background-color: #1a1f2e; }
        .from-gray-850 { --tw-gradient-from: #1a1f2e; }
        .via-gray-850 { --tw-gradient-stops: var(--tw-gradient-from), #1a1f2e, var(--tw-gradient-to); }
        .to-gray-850 { --tw-gradient-to: #1a1f2e; }

        /* Enhanced Components */
        .cursor-glow {
          position: fixed;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          transform: translate(-50%, -50%);
          transition: all 0.3s ease;
          z-index: 9999;
        }

        .glass-nav-enhanced {
          background: rgba(17, 24, 39, 0.85);
          backdrop-filter: saturate(180%) blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
        }

        .glass-badge {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }

        .glass-button-enhanced {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .glass-button-enhanced:hover {
          background: rgba(255, 255, 255, 0.15);
          box-shadow: 0 8px 32px rgba(59, 130, 246, 0.3);
        }

        .nav-link-enhanced {
          position: relative;
          color: rgb(209, 213, 219);
          font-weight: 500;
          font-size: 0.875rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .nav-link-enhanced:hover {
          color: white;
        }

        .nav-underline {
          position: absolute;
          bottom: -0.25rem;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(to right, rgb(59, 130, 246), rgb(168, 85, 247));
          transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .nav-link-enhanced:hover .nav-underline {
          width: 100%;
        }

        .hero-title {
          font-size: clamp(2rem, 5vw, 4rem);
          font-weight: 800;
          line-height: 1.1;
          color: white;
          animation: fadeInUp 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          opacity: 0;
        }

        .feature-card {
          position: relative;
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 1.5rem;
          padding: 1.5rem;
          text-align: center;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          cursor: pointer;
        }

        .feature-card:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(59, 130, 246, 0.5);
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0 20px 60px rgba(59, 130, 246, 0.3);
        }

        .feature-icon {
          width: 4rem;
          height: 4rem;
          margin: 0 auto 1rem;
          border-radius: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          box-shadow: 0 8px 32px rgba(59, 130, 246, 0.3);
        }

        .feature-card:hover .feature-icon {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 12px 48px rgba(59, 130, 246, 0.5);
        }

        .feature-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.5s ease;
        }

        .feature-card:hover .feature-glow {
          opacity: 1;
        }

        .cta-button-primary {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgb(59, 130, 246), rgb(147, 51, 234));
          color: white;
          padding: 1rem 2.5rem;
          border-radius: 0.75rem;
          font-weight: 600;
          font-size: 1rem;
          border: none;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 10px 40px rgba(59, 130, 246, 0.4);
          cursor: pointer;
          text-decoration: none;
        }

        .cta-button-primary:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 20px 60px rgba(59, 130, 246, 0.6);
        }

        .button-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), transparent);
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }

        .cta-button-primary:hover .button-glow {
          opacity: 1;
        }

        .cta-button-secondary {
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          color: white;
          padding: 1rem 2.5rem;
          border-radius: 0.75rem;
          font-weight: 600;
          font-size: 1rem;
          border: 2px solid rgba(59, 130, 246, 0.5);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          text-decoration: none;
        }

        .cta-button-secondary:hover {
          background: rgba(59, 130, 246, 0.1);
          border-color: rgb(59, 130, 246);
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 10px 40px rgba(59, 130, 246, 0.3);
        }

        .scroll-indicator {
          width: 1.5rem;
          height: 3rem;
          border: 2px solid rgba(156, 163, 175, 0.5);
          border-radius: 1.5rem;
          display: flex;
          justify-content: center;
          padding-top: 0.5rem;
        }

        .scroll-dot {
          width: 0.375rem;
          height: 0.75rem;
          background: rgb(59, 130, 246);
          border-radius: 0.375rem;
          animation: scroll 2s ease-in-out infinite;
        }

        .massive-text {
          font-size: clamp(8rem, 25vw, 35rem);
          font-weight: 900;
          letter-spacing: -0.05em;
          line-height: 1;
          user-select: none;
          white-space: nowrap;
          background: linear-gradient(180deg, rgba(59, 130, 246, 0.04) 0%, rgba(168, 85, 247, 0.04) 50%, rgba(59, 130, 246, 0.04) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          opacity: 0.5;
          text-shadow: 0 0 80px rgba(59, 130, 246, 0.1);
        }

        .section-title {
          font-size: clamp(1.75rem, 4vw, 3rem);
          font-weight: 800;
          color: white;
          margin-bottom: 1rem;
          background: linear-gradient(to right, white, rgba(255, 255, 255, 0.8));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .section-subtitle {
          font-size: clamp(1.125rem, 2vw, 1.25rem);
          color: rgb(156, 163, 175);
          font-weight: 300;
        }

        .product-card {
          background: linear-gradient(135deg, rgba(31, 41, 55, 0.9), rgba(17, 24, 39, 0.9));
          border-radius: 2rem;
          border: 1px solid rgba(75, 85, 99, 0.3);
          overflow: hidden;
          transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }

        .product-card:hover {
          border-color: rgba(59, 130, 246, 0.5);
          transform: translateY(-8px);
          box-shadow: 0 40px 80px -12px rgba(59, 130, 246, 0.3);
        }

        .product-icon-wrapper {
          background: linear-gradient(135deg, rgb(59, 130, 246), rgb(37, 99, 235));
          padding: 0.75rem;
          border-radius: 1rem;
          display: inline-flex;
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.4);
        }

        .product-icon-wrapper:hover {
          transform: scale(1.15) rotate(5deg);
          box-shadow: 0 15px 45px rgba(59, 130, 246, 0.6);
        }

        .feature-item {
          display: flex;
          align-items: center;
          padding: 0.75rem;
          border-radius: 0.75rem;
          background: rgba(255, 255, 255, 0.02);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .feature-item:hover {
          background: rgba(59, 130, 246, 0.1);
          transform: translateX(8px);
        }

        .phone-mockup-wrapper {
          position: relative;
          width: 280px;
          margin: 0 auto;
        }

        .phone-mockup {
          position: relative;
          background: linear-gradient(145deg, #2d3748, #1a202c);
          border-radius: 2.5rem;
          padding: 0.75rem;
          box-shadow: 
            0 50px 100px -20px rgba(0, 0, 0, 0.5),
            inset 0 0 0 8px #1a202c,
            inset 0 0 0 9px rgba(255, 255, 255, 0.1);
          transition: all 0.5s ease;
        }

        .phone-mockup:hover {
          transform: scale(1.05) rotateY(5deg);
          box-shadow: 
            0 60px 120px -20px rgba(59, 130, 246, 0.4),
            inset 0 0 0 8px #1a202c,
            inset 0 0 0 9px rgba(59, 130, 246, 0.3);
        }

        .phone-notch {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 8rem;
          height: 1.5rem;
          background: #1a202c;
          border-radius: 0 0 1.5rem 1.5rem;
          z-index: 10;
        }

        .phone-screen {
          position: relative;
          background: white;
          border-radius: 2rem;
          overflow: hidden;
          height: 560px;
        }

        .screenshot {
          position: absolute;
          inset: 0;
          opacity: 0;
          transform: scale(0.95);
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .screenshot.active {
          opacity: 1;
          transform: scale(1);
        }

        .screenshot-controls {
          position: absolute;
          bottom: 1rem;
          left: 0;
          right: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          z-index: 10;
        }

        .screenshot-btn {
          background: rgba(17, 24, 39, 0.9);
          backdrop-filter: blur(10px);
          color: white;
          padding: 0.5rem;
          border-radius: 9999px;
          border: none;
          transition: all 0.3s ease;
        }

        .screenshot-btn:hover {
          background: rgba(17, 24, 39, 1);
          transform: scale(1.15);
        }

        .screenshot-indicator {
          height: 0.5rem;
          width: 0.5rem;
          border-radius: 9999px;
          background: rgba(156, 163, 175, 0.5);
          transition: all 0.3s ease;
        }

        .screenshot-indicator.active {
          width: 2rem;
          background: rgb(59, 130, 246);
        }

        .screenshot-title {
          position: absolute;
          top: 1rem;
          left: 0;
          right: 0;
          text-align: center;
          z-index: 10;
        }

        .screenshot-title::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(17, 24, 39, 0.9);
          backdrop-filter: blur(10px);
          border-radius: 9999px;
          padding: 0.5rem 1rem;
        }

        .screenshot-title::after {
          content: attr(data-title);
          position: relative;
          color: white;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .phone-home-bar {
          position: absolute;
          bottom: 0.5rem;
          left: 50%;
          transform: translateX(-50%);
          width: 8rem;
          height: 0.25rem;
          background: rgba(107, 114, 128, 0.5);
          border-radius: 9999px;
        }

        .phone-power-btn {
          position: absolute;
          right: 0;
          top: 6rem;
          width: 0.25rem;
          height: 3rem;
          background: #2d3748;
          border-radius: 0 0.25rem 0.25rem 0;
        }

        .phone-volume-btn {
          position: absolute;
          left: 0;
          width: 0.25rem;
          height: 2rem;
          background: #2d3748;
          border-radius: 0.25rem 0 0 0.25rem;
        }

        .phone-volume-btn.top {
          top: 5rem;
        }

        .phone-volume-btn.bottom {
          top: 8rem;
        }

        .feature-benefit-card {
          position: relative;
          background: linear-gradient(135deg, rgba(31, 41, 55, 0.8), rgba(17, 24, 39, 0.8));
          backdrop-filter: blur(20px);
          padding: 2rem;
          border-radius: 1.5rem;
          border: 1px solid rgba(75, 85, 99, 0.3);
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          cursor: pointer;
        }

        .feature-benefit-card:hover {
          border-color: rgba(59, 130, 246, 0.5);
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 30px 60px rgba(59, 130, 246, 0.3);
        }

        .feature-benefit-icon {
          width: 4rem;
          height: 4rem;
          border-radius: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          transition: all 0.3s ease;
          box-shadow: 0 10px 40px rgba(59, 130, 246, 0.4);
        }

        .feature-benefit-card:hover .feature-benefit-icon {
          transform: scale(1.1) rotate(-5deg);
          box-shadow: 0 15px 60px rgba(59, 130, 246, 0.6);
        }

        .feature-benefit-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top, rgba(59, 130, 246, 0.15) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.5s ease;
        }

        .feature-benefit-card:hover .feature-benefit-glow {
          opacity: 1;
        }

        .stat-card {
          background: linear-gradient(135deg, rgba(31, 41, 55, 0.6), rgba(17, 24, 39, 0.6));
          backdrop-filter: blur(20px);
          padding: 1.5rem;
          border-radius: 1.25rem;
          border: 1px solid rgba(75, 85, 99, 0.3);
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          text-align: center;
        }

        .stat-card:hover {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2));
          border-color: rgba(59, 130, 246, 0.5);
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.3);
        }

        .about-card {
          position: relative;
          background: linear-gradient(135deg, rgba(31, 41, 55, 0.8), rgba(17, 24, 39, 0.8));
          backdrop-filter: blur(20px);
          padding: 2.5rem;
          border-radius: 2rem;
          border: 1px solid rgba(75, 85, 99, 0.3);
          transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
        }

        .about-card:hover {
          border-color: rgba(59, 130, 246, 0.5);
          transform: translateY(-12px);
          box-shadow: 0 40px 80px rgba(59, 130, 246, 0.4);
        }

        .about-card-inner {
          position: relative;
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1));
          padding: 2rem;
          border-radius: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .about-card-quote {
          background: rgba(255, 255, 255, 0.03);
          padding: 1.5rem;
          border-radius: 1rem;
          border-left: 4px solid rgb(59, 130, 246);
        }

        .about-card-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(59, 130, 246, 0.2) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.5s ease;
        }

        .about-card:hover .about-card-glow {
          opacity: 1;
        }

        .contact-item {
          display: flex;
          align-items: start;
          gap: 1.5rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          border-radius: 1.25rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.4s ease;
          cursor: pointer;
        }

        .contact-item:hover {
          background: rgba(59, 130, 246, 0.1);
          border-color: rgba(59, 130, 246, 0.3);
          transform: translateX(12px);
        }

        .contact-icon {
          background: linear-gradient(135deg, rgb(59, 130, 246), rgb(37, 99, 235));
          padding: 0.75rem;
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          box-shadow: 0 8px 24px rgba(59, 130, 246, 0.4);
        }

        .contact-item:hover .contact-icon {
          transform: scale(1.15) rotate(5deg);
          box-shadow: 0 12px 32px rgba(59, 130, 246, 0.6);
        }

        .contact-highlight {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1));
          backdrop-filter: blur(10px);
          padding: 2rem;
          border-radius: 1.25rem;
          border: 1px solid rgba(59, 130, 246, 0.3);
          transition: all 0.4s ease;
        }

        .contact-highlight:hover {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2));
          transform: scale(1.05);
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.3);
        }

        .contact-form {
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(20px);
          padding: 2rem;
          border-radius: 1.5rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .form-label {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: white;
          margin-bottom: 0.5rem;
          text-transform: capitalize;
        }

        .form-input {
          width: 100%;
          padding: 1rem;
          background: rgba(17, 24, 39, 0.8);
          border: 1px solid rgba(75, 85, 99, 0.3);
          border-radius: 0.75rem;
          color: white;
          outline: none;
          transition: all 0.3s ease;
          font-size: 0.9375rem;
        }

        .form-input:focus {
          background: rgba(17, 24, 39, 1);
          border-color: rgb(59, 130, 246);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .form-input::placeholder {
          color: rgba(156, 163, 175, 0.6);
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.5rem;
          height: 2.5rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 0.75rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(156, 163, 175, 0.8);
          transition: all 0.3s ease;
        }

        .social-link:hover {
          background: linear-gradient(135deg, rgb(59, 130, 246), rgb(147, 51, 234));
          color: white;
          transform: translateY(-4px) rotate(5deg);
          box-shadow: 0 8px 24px rgba(59, 130, 246, 0.4);
        }

        .footer-title {
          font-size: 0.875rem;
          font-weight: 700;
          color: white;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1rem;
        }

        .footer-link {
          font-size: 0.875rem;
          color: rgba(156, 163, 175, 0.8);
          transition: all 0.3s ease;
        }

        .footer-link:hover {
          color: white;
          transform: translateX(4px);
        }

        /* Responsive Adjustments */
        @media (max-width: 768px) {
          .massive-text {
            font-size: clamp(6rem, 20vw, 15rem);
          }
          
          .hero-title {
            font-size: clamp(2rem, 8vw, 3rem);
          }
          
          .section-title {
            font-size: clamp(1.75rem, 6vw, 2.5rem);
          }
        }
      `}</style>
    </div>
  );
}

export default App;