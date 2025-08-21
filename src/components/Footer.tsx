import React from 'react';
import { Bot, Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Active.AI</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Transforming businesses through intelligent AI automation solutions. 
              We specialize in chat agents, lead generation, and seamless CRM integrations 
              that drive real results.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                <Mail className="w-4 h-4 mr-3" />
                <span>hello@active-ai.com</span>
              </div>
              <div className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                <Phone className="w-4 h-4 mr-3" />
                <span>630-532-2100</span>
              </div>
              <div className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                <MapPin className="w-4 h-4 mr-3" />
                <span>Chicago, Illinois</span>
              </div>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              {[
                'AI Chat Agents',
                'Lead Generation',
                'CRM Integration',
                'Website Development',
                'Process Automation',
                'Custom AI Solutions',
                'Consulting Services'
              ].map((service) => (
                <li key={service}>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Company</h3>
            <ul className="space-y-3">
              {[
                'About Us',
                'Case Studies',
                'Blog',
                'Careers',
                'Contact',
                'Privacy Policy'
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Social Links and Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 Active.AI. All rights reserved. Powered by cutting-edge artificial intelligence.
            </p>
            
            <div className="flex space-x-4">
              {[
                { icon: Linkedin, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Github, href: '#' }
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:bg-slate-700 transition-all duration-300 transform hover:scale-110"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}