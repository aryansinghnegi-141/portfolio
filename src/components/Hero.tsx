
import React from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, ArrowDown, Code, Trophy, Target } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950 overflow-hidden">
      {/* Modern animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-teal-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-sky-500/15 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 rounded-full animate-pulse ${
                i % 3 === 0 ? 'bg-teal-400/40' : 
                i % 3 === 1 ? 'bg-orange-400/40' : 'bg-sky-400/40'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="text-white space-y-8 animate-fade-in">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 bg-teal-500/10 backdrop-blur-sm rounded-full px-4 py-2 border border-teal-400/30 animate-modern-glow">
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-teal-100">Available for opportunities</span>
            </div>

            <div className="space-y-6">
              <h1 className="text-6xl lg:text-8xl font-bold leading-tight tracking-tight">
                Hi! I Am
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-sky-400 to-orange-400 animate-gradient-rotate">
                  Aryan Singh Negi
                </span>
              </h1>
              
              <div className="space-y-4">
                <p className="text-2xl lg:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-orange-300 font-semibold tracking-wide">
                  Engineer. Adventurer. Army Aspirant.
                </p>
                <p className="text-lg text-gray-200 max-w-lg leading-relaxed">
                  Final-year B.Tech CSE student passionate about technology, driven by army values, 
                  and always ready for the next adventure. Building the future, one project at a time.
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="group bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-700 hover:to-sky-700 text-white font-semibold px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-modern-glow"
              >
                View My Work
                <ArrowDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-teal-400/50 text-teal-100 hover:bg-teal-500 hover:text-white font-semibold px-8 py-4 text-lg rounded-xl backdrop-blur-sm bg-teal-500/10 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Download Resume
              </Button>
            </div>

            {/* Social links */}
            <div className="flex gap-4 pt-6">
              {[
                { icon: Github, href: "https://github.com/aryansinghnegi-141", label: "GitHub", color: "hover:bg-slate-600/20 hover:border-slate-400" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/aryan-singh-negi-5b4b33292/", label: "LinkedIn", color: "hover:bg-sky-500/20 hover:border-sky-400" },
                { icon: Mail, href: "mailto:aryansinghnegi141@gmail.com", label: "Email", color: "hover:bg-orange-500/20 hover:border-orange-400" }
              ].map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? "_blank" : undefined}
                  rel={href.startsWith('http') ? "noopener noreferrer" : undefined}
                  className={`group p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 ${color} transition-all duration-300 transform hover:scale-110 hover:rotate-6`}
                  aria-label={label}
                >
                  <Icon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              {[
                { icon: Code, value: "15+", label: "Projects", gradient: "from-teal-500 to-sky-500" },
                { icon: Trophy, value: "8.29", label: "CGPA", gradient: "from-sky-500 to-blue-500" },
                { icon: Target, value: "4+", label: "Years Experience", gradient: "from-orange-500 to-red-500" }
              ].map(({ icon: Icon, value, label, gradient }) => (
                <div key={label} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300 group">
                  <Icon className={`w-6 h-6 bg-gradient-to-r ${gradient} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform`} />
                  <div className="text-2xl font-bold text-white">{value}</div>
                  <div className="text-sm text-gray-300">{label}</div>
                </div>
              ))}
            </div>

            {/* Value badges */}
            <div className="flex flex-col gap-3 pt-6">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-teal-200 animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-teal-600 rounded-full animate-pulse"></div>
                  <span className="text-sm font-bold text-slate-800">Army Values</span>
                </div>
                <p className="text-xs text-slate-600 mt-1">Discipline • Brotherhood</p>
              </div>
              
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-sky-200 animate-fade-in delay-200">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-sky-600 rounded-full animate-pulse"></div>
                  <span className="text-sm font-bold text-slate-800">Tech Innovator</span>
                </div>
                <p className="text-xs text-slate-600 mt-1">Building the Future</p>
              </div>

              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-orange-200 animate-fade-in delay-300">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-orange-600 rounded-full animate-pulse"></div>
                  <span className="text-sm font-bold text-slate-800">Adventurer</span>
                </div>
                <p className="text-xs text-slate-600 mt-1">Always Exploring</p>
              </div>
            </div>
          </div>

          {/* Right content - Profile image section */}
          <div className="relative animate-fade-in delay-300">
            <div className="relative z-10 max-w-lg mx-auto">
              {/* Main profile container */}
              <div className="relative">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-teal-500 via-sky-500 to-orange-500 p-2 shadow-2xl animate-gradient-rotate">
                  <div className="w-full h-full rounded-2xl overflow-hidden relative">
                    {/* Profile image */}
                    <img 
                      src="/lovable-uploads/4cd5639a-4cd1-4ec7-a950-9dec9f24ab9e.png" 
                      alt="Aryan Singh Negi - Portfolio Profile"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Overlay gradient for better contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent"></div>
                  </div>
                </div>
                
                {/* Floating decorative elements */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-teal-400 rounded-full blur-lg animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-orange-400 rounded-full blur-lg animate-pulse delay-1000"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-12 border-2 border-teal-400/60 rounded-full flex justify-center backdrop-blur-sm bg-teal-500/10">
            <div className="w-1.5 h-4 bg-teal-400 rounded-full mt-2 animate-pulse"></div>
          </div>
          <span className="text-teal-300 text-xs font-medium">Scroll Down</span>
        </div>
      </div>
    </section>
  );
};
