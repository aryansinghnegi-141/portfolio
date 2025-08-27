
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Settings, Search, Briefcase } from 'lucide-react';

export const Services = () => {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Modern, responsive websites using HTML, CSS, Bootstrap, and ReactJS with clean, maintainable code.',
      features: ['Responsive Design', 'Modern UI/UX', 'Performance Optimized'],
      gradient: 'from-teal-500 to-sky-500'
    },
    {
      icon: Settings,
      title: 'Systems Programming',
      description: 'Low-level programming projects including OS kernels, compilers, and system utilities.',
      features: ['Compiler Design', 'OS Development', 'Custom Libraries'],
      gradient: 'from-sky-500 to-blue-500'
    },
    {
      icon: Search,
      title: 'Machine Learning',
      description: 'AI/ML prototypes for computer vision, NLP, and data analysis applications.',
      features: ['Computer Vision', 'NLP Projects', 'Data Analysis'],
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: Briefcase,
      title: 'Research & Writing',
      description: 'Technical research, documentation, and academic writing on AI and cybersecurity topics.',
      features: ['Technical Documentation', 'Research Papers', 'Project Reports'],
      gradient: 'from-emerald-500 to-teal-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-slate-50 to-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-sky-600 to-orange-600">Services</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 via-sky-500 to-orange-500 mx-auto mb-8"></div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Leveraging my diverse technical skills and collaborative approach to deliver 
            quality solutions across multiple domains of computer science.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-2 border-slate-200 hover:border-teal-300 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group bg-white">
              <CardHeader className="text-center pb-4">
                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${service.gradient} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className={`text-sm font-medium rounded-full px-3 py-1 transition-all duration-200 hover:scale-105 ${
                      index % 4 === 0 ? 'text-teal-800 bg-teal-100 hover:bg-teal-200 border border-teal-200' :
                      index % 4 === 1 ? 'text-sky-800 bg-sky-100 hover:bg-sky-200 border border-sky-200' :
                      index % 4 === 2 ? 'text-orange-800 bg-orange-100 hover:bg-orange-200 border border-orange-200' :
                      'text-emerald-800 bg-emerald-100 hover:bg-emerald-200 border border-emerald-200'
                    }`}>
                      {feature}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-teal-50 via-sky-50 to-orange-50 rounded-2xl p-8 max-w-4xl mx-auto border border-teal-200">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-700 to-sky-700 bg-clip-text text-transparent mb-4">Ready to Collaborate?</h3>
            <p className="text-lg text-slate-700 mb-6">
              Let's work together to bring your ideas to life. I believe in the power of teamwork, 
              discipline, and continuous learning to achieve exceptional results.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm border border-teal-200">
                <div className="w-3 h-3 bg-teal-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-slate-700">Quick Response</span>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm border border-sky-200">
                <div className="w-3 h-3 bg-sky-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-slate-700">Quality Delivery</span>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm border border-orange-200">
                <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-slate-700">Team Collaboration</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
