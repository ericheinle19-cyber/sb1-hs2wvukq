import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      title: "CEO, TechFlow Solutions",
      company: "TechFlow Solutions",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "Active.AI transformed our customer service completely. Our AI agents now handle 80% of inquiries automatically, and customer satisfaction has increased by 45%. The ROI was evident within the first month."
    },
    {
      name: "Marcus Johnson",
      title: "VP of Sales, GrowthCorp",
      company: "GrowthCorp",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "The lead generation automation has been a game-changer. We're seeing 3x more qualified leads and our sales team can focus on closing deals instead of prospecting. Highly recommend their services."
    },
    {
      name: "Emily Rodriguez",
      title: "Operations Director, DataSync Inc",
      company: "DataSync Inc",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "The CRM integration was seamless and the ongoing support is exceptional. Our data accuracy improved dramatically and our team's productivity increased by 60%. Worth every penny."
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-800 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Trusted by <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Industry Leaders</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See how businesses like yours are achieving remarkable results with our AI automation solutions
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:transform hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-cyan-400/20 group-hover:border-cyan-400/50 transition-colors duration-300"
                  />
                  <div>
                    <h4 className="font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-400 text-sm">{testimonial.title}</p>
                    <p className="text-gray-500 text-sm">{testimonial.company}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-cyan-400/30" />
                  <p className="text-gray-300 leading-relaxed pl-6">
                    "{testimonial.text}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="animate-slide-up delay-600">
            <div className="text-3xl font-bold text-cyan-400 mb-2">98%</div>
            <div className="text-gray-400 text-sm">Client Satisfaction</div>
          </div>
          <div className="animate-slide-up delay-700">
            <div className="text-3xl font-bold text-blue-400 mb-2">4.9/5</div>
            <div className="text-gray-400 text-sm">Average Rating</div>
          </div>
          <div className="animate-slide-up delay-800">
            <div className="text-3xl font-bold text-purple-400 mb-2">250+</div>
            <div className="text-gray-400 text-sm">Projects Delivered</div>
          </div>
          <div className="animate-slide-up delay-900">
            <div className="text-3xl font-bold text-green-400 mb-2">90%</div>
            <div className="text-gray-400 text-sm">Productivity Increase</div>
          </div>
        </div>
      </div>
    </section>
  );
}