
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const About = () => {
  const skills = [
    'Leadership', 'Team Collaboration', 'Adaptability', 'Time Management',
    'Strategic Thinking', 'Problem Solving', 'Discipline', 'Brotherhood'
  ];

  const timeline = [
    {
      year: '2020-2022',
      title: 'Fylfot Public School',
      description: '10th & 12th Grade - 91.6%',
      type: 'education'
    },
    {
      year: '2022-2026',
      title: 'B.Tech CSE - GEHU',
      description: 'Current CGPA: 8.29',
      type: 'education'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 via-white to-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-sky-600 to-orange-600">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 via-sky-500 to-orange-500 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              I'm a final-year B.Tech Computer Science student at Graphic Era Hill University, Dehradun, 
              with a passion for exploring the real-world impact of technology through collaborative team projects.
            </p>
            
            <p className="text-lg text-slate-700 leading-relaxed">
              Deeply inspired by the <strong className="text-teal-700">Indian Army</strong>, I derive my core values of brotherhood, courage, 
              leadership, and discipline from its noble ethos. My active participation in sports like football, 
              badminton, basketball, and table tennis has shaped my team spirit and strategic thinking.
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              My love for cycling, trekking, and outdoor challenges reflects my resilience and sense of adventure. 
              These values drive my academic pursuits, organizational involvement, and personal growth.
            </p>

            <div className="space-y-4">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-700 to-sky-700 bg-clip-text text-transparent">Core Values & Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className={`
                    ${index % 3 === 0 ? 'bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-300' : 
                      index % 3 === 1 ? 'bg-sky-100 text-sky-800 hover:bg-sky-200 border-sky-300' : 
                      'bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-300'}
                    transition-all duration-200 hover:scale-105 border
                  `}>
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-sky-700 to-orange-700 bg-clip-text text-transparent">Educational Journey</h3>
            <div className="space-y-4">
              {timeline.map((item, index) => (
                <Card key={index} className={`border-l-4 ${index === 0 ? 'border-l-teal-500' : 'border-l-sky-500'} hover:shadow-lg transition-all duration-300 hover:scale-[1.02] bg-white border-slate-200`}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-semibold text-slate-900">{item.title}</h4>
                      <Badge variant="outline" className={`${index === 0 ? 'text-teal-700 border-teal-400 bg-teal-50' : 'text-sky-700 border-sky-400 bg-sky-50'}`}>
                        {item.year}
                      </Badge>
                    </div>
                    <p className="text-slate-600">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-gradient-to-r from-teal-50 via-sky-50 to-orange-50 rounded-lg p-6 border border-teal-200">
              <h4 className="text-lg font-semibold bg-gradient-to-r from-teal-800 to-sky-800 bg-clip-text text-transparent mb-2">Fun Fact</h4>
              <p className="text-slate-700">
                I'm currently tracking my fitness journey on the Adidas Running App (Level 2) 
                and have participated in CBSE North Zone competitions for both football and badminton!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
