"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { BookOpen, Play, Award, TrendingUp, Clock, ChevronLeft, Flame } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { courses } from '@/data/courses';

export default function DashboardPage() {
  const { user } = useAuth();
  const myCourses = courses.slice(0, 3);
  const recentLessons = [
    { title: 'الذرة ومكوناتها', course: 'كيمياء أولى ثانوي', progress: 75, time: 'منذ ساعتين' },
    { title: 'الجدول الدوري', course: 'كيمياء أولى ثانوي', progress: 45, time: 'منذ يوم' },
    { title: 'أنواع التفاعلات', course: 'كيمياء ثانية ثانوي', progress: 30, time: 'منذ 3 أيام' },
  ];

  return (
    <div className="p-6 lg:p-8">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">مرحباً بك يا {user?.name?.split(' ')[0]} 👋</h1>
        <p className="text-slate-500">استمر في تعلمك، أنت على الطريق الصحيح!</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'الكورسات المسجلة', value: '3', icon: BookOpen, color: 'bg-blue-50 text-blue-600' },
          { label: 'الدروس المكتملة', value: '18', icon: Play, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'نسبة التقدم', value: '65%', icon: TrendingUp, color: 'bg-amber-50 text-amber-600' },
          { label: 'الاختبارات', value: '5', icon: Award, color: 'bg-violet-50 text-violet-600' },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
              <stat.icon size={20} />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Continue Learning */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900">استمر في التعلم</h2>
              <Link href="/dashboard/courses" className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                عرض الكل <ChevronLeft size={16} />
              </Link>
            </div>
            <div className="space-y-4">
              {myCourses.map((course, i) => (
                <div key={course.id} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                  <img src={course.image} alt={course.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-900 text-sm truncate">{course.title}</h3>
                    <p className="text-xs text-slate-500 mb-2">{course.instructor}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 rounded-full" style={{ width: `${[65, 42, 78][i]}%` }} />
                      </div>
                      <span className="text-xs font-medium text-slate-600">{[65, 42, 78][i]}%</span>
                    </div>
                  </div>
                  <Link href={`/dashboard/lessons/${course.modules[0]?.lessons[0]?.id}`}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition-colors shrink-0">
                    استمر
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Lessons */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-6">آخر الدروس</h2>
            <div className="space-y-3">
              {recentLessons.map((lesson, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                    <Play size={16} className="text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-slate-900 text-sm">{lesson.title}</h3>
                    <p className="text-xs text-slate-500">{lesson.course}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-slate-400">{lesson.time}</p>
                    <p className="text-xs font-medium text-blue-600">{lesson.progress}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
            <div className="flex items-center gap-2 mb-3">
              <Flame size={20} className="text-amber-300" />
              <h3 className="font-bold"> streak يومي</h3>
            </div>
            <p className="text-3xl font-bold mb-1">12 يوم</p>
            <p className="text-sm text-blue-100">استمر في التعلم يومياً للحفاظ على streak!</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-4">التقدم الأسبوعي</h3>
            <div className="flex items-end justify-between h-32 gap-2">
              {['سبت', 'أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة'].map((day, i) => (
                <div key={day} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-blue-100 rounded-t-lg relative" style={{ height: `${[40, 65, 30, 80, 55, 70, 20][i]}%` }}>
                    <div className="absolute bottom-0 left-0 right-0 bg-blue-600 rounded-t-lg transition-all" style={{ height: '100%' }} />
                  </div>
                  <span className="text-xs text-slate-500">{day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
