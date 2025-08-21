import React from 'react';
import { ArrowRight, Bot, Zap, Target } from 'lucide-react';

interface HeroProps {
  onBookCallClick?: () => void;
}

export default function Hero({ onBookCallClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-16">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
      
      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Floating icons */}
        <div className="absolute -top-20 left-10 animate-bounce delay-300">
          <Bot className="w-8 h-8 text-cyan-400 opacity-60" />
        </div>
        <div className="absolute -top-16 right-10 animate-bounce delay-700">
          <Zap className="w-6 h-6 text-blue-400 opacity-60" />
        </div>
        <div className="absolute top-20 right-20 animate-bounce delay-1000">
          <Target className="w-7 h-7 text-purple-400 opacity-60" />
        </div>
        
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Transform Your Business with
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent animate-pulse">
              AI Automation
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Supercharge your operations with intelligent chat agents, automated lead generation, 
            and seamless CRM integrations that work 24/7
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="https://calendly.com/ericheinle1/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 animate-slide-up"
            >
              <span className="relative z-10 flex items-center gap-2">
                Book a Strategy Call
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            </a>
            
            <button className="px-8 py-4 border-2 border-gray-600 text-gray-300 font-semibold rounded-lg transition-all duration-300 hover:border-cyan-400 hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-400/20 animate-slide-up delay-200">
              View Case Studies
            </button>
          </div>
        </div>
        
        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 animate-slide-up delay-400">
          <div className="text-center">
            <div className="text-4xl font-bold text-cyan-400 mb-2">200+</div>
            <div className="text-gray-400">Businesses Automated</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-400 mb-2">85%</div>
            <div className="text-gray-400">Increase in Lead Quality</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">24/7</div>
            <div className="text-gray-400">Automated Operations</div>
          </div>
        </div>
      </div>
    </section>
  );
}