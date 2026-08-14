"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Clock, TrendingUp, ChevronLeft } from 'lucide-react';
import { courses } from '@/data/courses';

export default function DashboardCoursesPage() {
  const myCourses = courses.slice(0, 4);

  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">كورساتي</h1>
          <p className="text-slate-500">جميع الكورسات التي اشتركت بها</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {myCourses.map((course, i) => (
          <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="relative h-40">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 right-4 left-4">
                  <h3 className="font-bold text-white text-lg">{course.title}</h3>
                  <p className="text-white/80 text-sm">{course.instructor}</p>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1"><Play size={14} /> {course.lessonsCount} درس</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
                  </div>
                  <span className="text-sm font-medium text-blue-600">{[65, 42, 78, 30][i]}% مكتمل</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${[65, 42, 78, 30][i]}%` }} />
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">آخر درس: {course.modules[0]?.lessons[0]?.title}</p>
                  <Link href={`/dashboard/lessons/${course.modules[0]?.lessons[0]?.id}`}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-1">
                    استمر <ChevronLeft size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
