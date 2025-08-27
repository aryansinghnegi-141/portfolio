
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Star } from 'lucide-react';

export const Experience = () => {
  const experiences = [
    {
      title: 'IEEE Conference 2025',
      role: 'Volunteer Official',
      year: '2025',
      type: 'Conference',
      description: 'Supporting technical conference operations and participant coordination.'
    },
    {
      title: 'President Cup Tournaments',
      role: 'Organizer/Official',
      year: '2024-2025',
      type: 'Sports',
      description: 'Organizing and officiating multi-sport tournaments with strategic event management.'
    },
    {
      title: 'Cybersecurity Workshop',
      role: 'Coordinator (Former Core Member)',
      year: '2023-2025',
      type: 'Technical',
      description: 'Led cybersecurity awareness sessions and technical workshops for students.'
    },
    {
      title: 'OJAS 2.0 Sports Fest - UPES',
      role: 'Badminton Official',
      year: '2025',
      type: 'Sports',
      description: 'Official referee for badminton tournaments at inter-university sports festival.'
    }
  ];

  const achievements = [
    {
      title: 'CBSE Sahodaya U14 Football',
      award: 'Winners',
      icon: Star
    },
    {
      title: 'North Zone Badminton (CBSE U14)',
      award: 'Participant',
      icon: Star
    },
    {
      title: 'Adidas Running App',
      award: 'Level 2 Runner',
      icon: Star
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-teal-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-sky-400 to-orange-400">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 via-sky-400 to-orange-400 mx-auto mb-8"></div>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            From organizing events to competing in sports, here's how I've applied my values of 
            leadership, teamwork, and discipline in real-world scenarios.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Experience Timeline */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <Calendar className="w-6 h-6 text-teal-400" />
              Professional Experience
            </h3>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <Card key={index} className="bg-gradient-to-r from-slate-800/90 via-teal-900/20 to-sky-900/20 border-teal-400/20 hover:border-sky-400/40 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-teal-500/10">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-xl font-bold text-white">{exp.title}</CardTitle>
                      <Badge variant="secondary" className="bg-teal-500/20 text-teal-300 border-teal-400">
                        {exp.year}
                      </Badge>
                    </div>
                    <div className="flex gap-2 items-center">
                      <h4 className="text-lg font-semibold text-sky-400">{exp.role}</h4>
                      <Badge variant="outline" className={`
                        ${index % 3 === 0 ? 'border-teal-400 text-teal-300' :
                          index % 3 === 1 ? 'border-sky-400 text-sky-300' :
                          'border-orange-400 text-orange-300'}
                      `}>
                        {exp.type}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300">{exp.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Achievements Sidebar */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <Star className="w-6 h-6 text-orange-400" />
              Sports Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <Card key={index} className="bg-gradient-to-r from-teal-900/20 via-sky-900/20 to-orange-900/20 border-teal-400/20 hover:border-orange-400/40 transition-all duration-300 hover:scale-105">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <achievement.icon className="w-6 h-6 text-orange-400 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-1">{achievement.title}</h4>
                        <p className="text-teal-400 font-medium">{achievement.award}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Leadership Values */}
            <div className="mt-8 bg-gradient-to-br from-slate-800/80 via-blue-900/30 to-teal-900/30 rounded-lg p-6 border border-teal-400/20">
              <h4 className="text-lg font-bold text-white mb-4">Leadership Values</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
                  <span className="text-slate-300">Army-inspired Discipline</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></div>
                  <span className="text-slate-300">Strategic Event Management</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                  <span className="text-slate-300">Team Coordination</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="text-slate-300">Contingency Planning</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
