import { useNavigate } from 'react-router-dom';
import { ArrowRight, Network, Clock, Brain, Activity, BarChart3 } from 'lucide-react';
import ParticleNetwork from '@/components/ParticleNetwork';

export default function Landing() {
  const navigate = useNavigate();

  const handleInitialize = () => {
    navigate('/terminal');
  };

  const features = [
    {
      icon: Network,
      title: "Knowledge Graph",
      description: "5,000+ interconnected companies mapped in real-time with supply chain dependencies."
    },
    {
      icon: Clock,
      title: "Time Travel",
      description: "Simulate future market states from T+1 to T+6 months ahead."
    },
    {
      icon: Brain,
      title: "AI Reasoning",
      description: "Understand the 'why' behind market movements with causal AI."
    },
    {
      icon: Activity,
      title: "Live Contagion",
      description: "Watch disruptions ripple through markets in real-time."
    },
    {
      icon: BarChart3,
      title: "Impact Scoring",
      description: "Quantify risk exposure across your entire portfolio."
    }
  ];

  return (
    <div className="min-h-screen bg-black flex flex-col relative overflow-hidden">
      {/* Particle Network Background */}
      <div className="absolute inset-0 z-0">
        <ParticleNetwork />
      </div>

      {/* Multiple Gradient Overlays for depth */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 30% 20%, rgba(34, 211, 238, 0.08) 0%, transparent 50%)',
        }}
      />
      <div 
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 70% 80%, rgba(139, 92, 246, 0.08) 0%, transparent 50%)',
        }}
      />
      <div 
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.2) 40%, rgba(15, 10, 40, 0.7) 80%, rgba(10, 5, 30, 0.95) 100%)',
        }}
      />

      {/* Floating orbs for extra depth */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse z-5" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse z-5" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-pulse z-5" style={{ animationDelay: '2s' }} />

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 relative z-20 pt-16">
        <div className="text-center max-w-4xl mx-auto">
          {/* Animated rings behind logo */}
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 -m-8 rounded-full border border-cyan-500/20 animate-ping" style={{ animationDuration: '3s' }} />
            <div className="absolute inset-0 -m-16 rounded-full border border-cyan-500/10 animate-ping" style={{ animationDuration: '4s', animationDelay: '0.5s' }} />
            
            {/* Badge */}
            <div className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-cyan-500/40 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-lg shadow-cyan-400/50" />
              <span className="text-cyan-400 text-sm font-medium tracking-wide">Supply Chain Intelligence</span>
            </div>
          </div>

          {/* Headline with glow */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight relative">
            <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.5)]">Market-Weaver</span>
          </h1>

          {/* Sub-headline with gradient */}
          <p className="text-xl md:text-2xl font-medium mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            The Contagion Engine for Global Markets
          </p>

          {/* Description */}
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Visualize how disruptions cascade through supply chains. Predict second-order effects. Trade on causality, not correlation.
          </p>

          {/* CTA Button with enhanced glow */}
          <button
            onClick={handleInitialize}
            className="group relative px-10 py-4 text-base font-semibold text-white rounded-xl border border-cyan-400/50 backdrop-blur-md transition-all duration-500 hover:border-transparent hover:scale-105 overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(34, 211, 238, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
              boxShadow: '0 0 40px rgba(34, 211, 238, 0.2), 0 0 80px rgba(139, 92, 246, 0.1), inset 0 0 30px rgba(34, 211, 238, 0.05)',
            }}
          >
            <span 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(135deg, #22d3ee 0%, #8b5cf6 100%)',
              }}
            />
            <span className="relative flex items-center gap-3">
              <span className="tracking-wider">INITIALIZE TERMINAL</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 mt-16 mb-12">
            {[
              { value: "5,000+", label: "Companies Mapped" },
              { value: "T+6", label: "Months Ahead" },
              { value: "Real-time", label: "Contagion Tracking" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-cyan-400 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="w-full max-w-5xl mx-auto mt-8 mb-20 px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-5 rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm hover:border-cyan-500/40 hover:from-cyan-500/10 hover:to-purple-500/5 transition-all duration-500 hover:-translate-y-1"
                style={{
                  boxShadow: 'inset 0 1px 0 0 rgba(255,255,255,0.05)',
                }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center mb-3 group-hover:from-cyan-500/30 group-hover:to-purple-500/30 transition-all duration-500">
                  <feature.icon className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{feature.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}