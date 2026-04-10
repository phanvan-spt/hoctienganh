import React from 'react';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { MOCK_LESSONS } from '../data';
import { Lesson as LessonType } from '../types';

export const Lesson = ({ user, onStartLesson }: { user: any, onStartLesson: (l: LessonType) => void }) => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-800">Lessons</h2>
          <p className="text-slate-500">Choose a topic to start learning!</p>
        </div>
        <div className="flex gap-2">
          <Badge className={user.level === 'Pre Starters' ? "bg-sky text-white" : "bg-slate-100 text-slate-500"}>Pre Starters</Badge>
          <Badge className={user.level === 'Starters' ? "bg-sky text-white" : "bg-slate-100 text-slate-500"}>Starters</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_LESSONS.map((lesson) => (
          <Card 
            key={lesson.id} 
            onClick={() => onStartLesson(lesson)}
            className="rounded-3xl border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
          >
            <CardContent className="p-6 space-y-4">
              <div className="w-full aspect-video bg-slate-100 rounded-2xl flex items-center justify-center overflow-hidden">
                <img src={lesson.vocabulary[0].image} alt={lesson.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div>
                <Badge variant="outline" className="mb-2 text-sky border-sky/30">{lesson.topic}</Badge>
                <h3 className="text-xl font-bold text-slate-800">{lesson.title}</h3>
                <p className="text-slate-500 text-sm line-clamp-2">{lesson.description}</p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                      {i}
                    </div>
                  ))}
                </div>
                <Button className="bg-sky hover:bg-sky/90 text-white rounded-xl bouncy-button">
                  Start
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
