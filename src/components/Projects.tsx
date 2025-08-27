
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, Search } from 'lucide-react';

export const Projects = () => {
  const projects = [
    {
      title: 'Big Integer Library',
      description: 'Custom implementation for handling arbitrary precision arithmetic operations',
      tech: ['C++', 'Data Structures'],
      category: 'Systems'
    },
    {
      title: 'Plant Disease Detection',
      description: 'ML model for identifying plant diseases using computer vision techniques',
      tech: ['Python', 'Machine Learning', 'OpenCV'],
      category: 'AI/ML'
    },
    {
      title: 'Resume Analyzer',
      description: 'NLP-powered tool for analyzing and scoring resumes against job descriptions',
      tech: ['Python', 'NLP', 'Machine Learning'],
      category: 'AI/ML'
    },
    {
      title: 'C-like Language Compiler',
      description: 'Custom compiler implementation with lexical and syntax analysis',
      tech: ['Lex', 'Yacc', 'C++'],
      category: 'Systems'
    },
    {
      title: 'Mini Operating System',
      description: 'Basic OS with bootloader and kernel functionality from scratch',
      tech: ['Assembly', 'C', 'Low-level Programming'],
      category: 'Systems'
    },
    {
      title: 'Medical Billing System',
      description: 'Desktop application for managing medical billing and patient records',
      tech: ['Java', 'AWT/Swing', 'Database'],
      category: 'Application'
    },
    {
      title: 'Facial & Emotion Detection',
      description: 'Research project on real-time facial recognition and emotion analysis',
      tech: ['Python', 'OpenCV', 'Deep Learning'],
      category: 'Research'
    }
  ];

  const categories = ['All', 'Systems', 'AI/ML', 'Application', 'Research'];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-sky-400 to-orange-400">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 via-sky-400 to-orange-400 mx-auto mb-8"></div>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            From systems programming to machine learning, here are some of the projects 
            that showcase my journey through different domains of computer science.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <Button 
              key={index}
              variant={index === 0 ? "default" : "outline"}
              className={index === 0 
                ? "bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-700 hover:to-sky-700 text-white animate-modern-glow" 
                : "border-teal-400 text-teal-300 hover:bg-teal-500/20 hover:text-white hover:border-sky-400 transition-all duration-300"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="bg-gradient-to-br from-slate-800/90 via-blue-900/30 to-indigo-900/30 border-teal-400/20 hover:border-sky-400/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/10">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-xl font-bold text-white">{project.title}</CardTitle>
                  <Badge variant="secondary" className={`
                    ${index % 4 === 0 ? 'bg-teal-500/20 text-teal-300 border-teal-400' :
                      index % 4 === 1 ? 'bg-sky-500/20 text-sky-300 border-sky-400' :
                      index % 4 === 2 ? 'bg-orange-500/20 text-orange-300 border-orange-400' :
                      'bg-emerald-500/20 text-emerald-300 border-emerald-400'}
                  `}>
                    {project.category}
                  </Badge>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{project.description}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className={`
                        ${techIndex % 3 === 0 ? 'border-teal-400 text-teal-300 hover:bg-teal-500/20' :
                          techIndex % 3 === 1 ? 'border-sky-400 text-sky-300 hover:bg-sky-500/20' :
                          'border-orange-400 text-orange-300 hover:bg-orange-500/20'}
                        transition-all duration-200
                      `}>
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Button size="sm" variant="outline" className="border-teal-400 text-teal-300 hover:bg-teal-500/20 hover:text-white">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                    <Button size="sm" variant="outline" className="border-sky-400 text-sky-300 hover:bg-sky-500/20 hover:text-white">
                      <Search className="w-4 h-4 mr-2" />
                      Demo
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
