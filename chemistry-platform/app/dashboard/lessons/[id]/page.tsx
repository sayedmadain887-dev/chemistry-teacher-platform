"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Play, Pause, Volume2, Maximize, ChevronLeft, ChevronRight, 
  CheckCircle, Circle, Lock, FileText, Clock
} from 'lucide-react';
import { courses } from '@/data/courses';
import { useToast } from '@/components/shared/Toast';

export default function LessonPage() {
  const params = useParams();
  const { showToast } = useToast();
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35);
  const [completed, setCompleted] = useState(false);

  // Find lesson across all courses
  let currentLesson: any = null;
  let currentCourse: any = null;
  let currentModule: any = null;
  let lessonIndex = 0;
  let allLessons: any[] = [];

  for (const course of courses) {
    for (const module of course.modules) {
      for (const lesson of module.lessons) {
        allLessons.push({ ...lesson, course, module });
        if (lesson.id === params.id) {
          currentLesson = lesson;
          currentCourse = course;
          currentModule = module;
        }
      }
    }
  }

  const currentIdx = allLessons.findIndex(l => l.id === params.id);
  const prevLesson = allLessons[currentIdx - 1];
  const nextLesson = allLessons[currentIdx + 1];

  const handleComplete = () => {
    setCompleted(true);
    showToast('تم إكمال الدرس بنجاح!', 'success');
  };

  if (!currentLesson) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">الدرس غير موجود</h1>
          <Link href="/dashboard/courses" className="text-blue-600 hover:underline">العودة للكورسات</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Video Player */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-black rounded-2xl overflow-hidden aspect-video relative group">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-110 transition-transform"
                    onClick={() => setIsPlaying(!isPlaying)}>
                    {isPlaying ? <Pause size={32} /> : <Play size={32} className="mr-1" />}
                  </div>
                  <p className="text-lg font-medium">{currentLesson.title}</p>
                  <p className="text-sm text-white/60">{currentLesson.duration}</p>
                </div>
              </div>
              {/* Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="h-1 bg-white/30 rounded-full mb-3 cursor-pointer">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${progress}%` }} />
                </div>
                <div className="flex items-center justify-between text-white">
                  <div className="flex items-center gap-3">
                    <button onClick={() => setIsPlaying(!isPlaying)}>
                      {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                    </button>
                    <Volume2 size={20} />
                    <span className="text-sm">{currentLesson.duration}</span>
                  </div>
                  <Maximize size={20} />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-xl font-bold text-slate-900 mb-2">{currentLesson.title}</h1>
                  <p className="text-slate-500">{currentLesson.description}</p>
                </div>
                <button onClick={handleComplete}
                  className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors ${
                    completed ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}>
                  <CheckCircle size={16} />
                  {completed ? 'تم الإكمال' : 'إكمال الدرس'}
                </button>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1"><Clock size={14} /> {currentLesson.duration}</span>
                <span className="flex items-center gap-1"><FileText size={14} /> {currentLesson.type === 'video' ? 'فيديو' : 'PDF'}</span>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              {prevLesson ? (
                <Link href={`/dashboard/lessons/${prevLesson.id}`}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 transition-colors">
                  <ChevronRight size={18} />
                  <div className="text-right">
                    <p className="text-xs text-slate-500">الدرس السابق</p>
                    <p className="text-sm font-medium text-slate-900">{prevLesson.title}</p>
                  </div>
                </Link>
              ) : <div />}
              {nextLesson ? (
                <Link href={`/dashboard/lessons/${nextLesson.id}`}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 transition-colors">
                  <div className="text-left">
                    <p className="text-xs text-slate-500">الدرس التالي</p>
                    <p className="text-sm font-medium text-slate-900">{nextLesson.title}</p>
                  </div>
                  <ChevronLeft size={18} />
                </Link>
              ) : <div />}
            </div>
          </div>

          {/* Sidebar - Course Content */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden sticky top-24">
              <div className="p-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-900">محتوى الكورس</h3>
                <p className="text-xs text-slate-500">{currentCourse?.title}</p>
              </div>
              <div className="max-h-[600px] overflow-y-auto">
                {currentCourse?.modules.map((module: any, mi: number) => (
                  <div key={module.id}>
                    <div className="px-4 py-3 bg-slate-50 text-sm font-medium text-slate-700">
                      {module.title}
                    </div>
                    {module.lessons.map((lesson: any, li: number) => (
                      <Link key={lesson.id} href={`/dashboard/lessons/${lesson.id}`}>
                        <div className={`px-4 py-3 flex items-center gap-3 hover:bg-slate-50 transition-colors border-b border-slate-50 ${
                          lesson.id === params.id ? 'bg-blue-50 border-r-2 border-r-blue-600' : ''
                        }`}>
                          <div className="w-6 h-6 flex items-center justify-center shrink-0">
                            {lesson.status === 'completed' ? (
                              <CheckCircle size={16} className="text-emerald-500" />
                            ) : lesson.status === 'locked' ? (
                              <Lock size={14} className="text-slate-300" />
                            ) : (
                              <Circle size={16} className="text-blue-500" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm truncate ${lesson.id === params.id ? 'font-medium text-blue-600' : 'text-slate-700'}`}>
                              {li + 1}. {lesson.title}
                            </p>
                            <p className="text-xs text-slate-400">{lesson.duration}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
