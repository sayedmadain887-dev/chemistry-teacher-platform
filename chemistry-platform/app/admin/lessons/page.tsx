"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, Pencil, Trash2, Play, FileText, CheckCircle } from 'lucide-react';
import { courses } from '@/data/courses';
import { useToast } from '@/components/shared/Toast';

export default function AdminLessonsPage() {
  const { showToast } = useToast();
  const [search, setSearch] = useState('');

  const allLessons: any[] = [];
  courses.forEach(course => {
    course.modules.forEach(module => {
      module.lessons.forEach(lesson => {
        allLessons.push({ ...lesson, courseName: course.title, moduleName: module.title });
      });
    });
  });

  const filtered = allLessons.filter(l => l.title.includes(search) || l.courseName.includes(search));

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">إدارة الدروس</h1>
          <p className="text-slate-500">إدارة جميع الدروس على المنصة</p>
        </div>
      </div>
      <div className="relative mb-6">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="بحث عن درس..."
          className="w-full pr-10 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none bg-white" />
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الدرس</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الكورس</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الوحدة</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">المدة</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">النوع</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((lesson, i) => (
                <motion.tr key={lesson.id + i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.01 }}
                  className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                        <Play size={14} className="text-blue-600" />
                      </div>
                      <span className="font-medium text-slate-900 text-sm">{lesson.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{lesson.courseName}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{lesson.moduleName}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{lesson.duration}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                      {lesson.type === 'video' ? 'فيديو' : lesson.type === 'pdf' ? 'PDF' : 'اختبار'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"><Eye size={16} /></button>
                      <button className="p-1.5 rounded-lg hover:bg-amber-50 text-amber-600 transition-colors"><Pencil size={16} /></button>
                      <button onClick={() => showToast('تم حذف الدرس!', 'success')} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600 transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
