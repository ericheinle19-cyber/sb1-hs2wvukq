import React from 'react';
import { MessageSquare, Users, Database, ArrowRight, Globe } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: MessageSquare,
      title: "AI Chat Agents",
      description: "Deploy intelligent conversational agents that handle customer inquiries, qualify leads, and provide instant support across all channels.",
      benefits: ["24/7 Customer Support", "Multi-language Capabilities", "Human-like Conversations", "Seamless Escalation"]
    },
    {
      icon: Users,
      title: "Lead Generation",
      description: "Automate your entire lead generation pipeline with AI-powered prospecting, qualification, and nurturing systems.",
      benefits: ["Smart Lead Scoring", "Automated Outreach", "Behavior Tracking", "Performance Analytics"]
    },
    {
      icon: Database,
      title: "CRM Integration",
      description: "Connect all your systems with intelligent automation that syncs data, triggers workflows, and maintains perfect records.",
      benefits: ["Real-time Data Sync", "Workflow Automation", "Custom Integrations", "Advanced Reporting"]
    },
    {
      icon: Globe,
      title: "Website Development",
      description: "Create stunning, high-performance websites that convert visitors into customers with modern design and seamless user experience.",
      benefits: ["Responsive Design", "SEO Optimization", "Fast Loading Speed", "Mobile-First Approach"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800/50 to-slate-900/50"></div>
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Powered by <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Next-Gen AI</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our cutting-edge automation solutions integrate seamlessly with your existing workflow, 
            delivering measurable results from day one
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:transform hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Glowing effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {feature.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-center text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                        <ArrowRight className="w-4 h-4 text-cyan-400 mr-3 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}