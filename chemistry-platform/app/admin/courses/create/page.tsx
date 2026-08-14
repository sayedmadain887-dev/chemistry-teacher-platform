"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Plus, Trash2, GripVertical, Save, X, ChevronLeft } from 'lucide-react';
import { useToast } from '@/components/shared/Toast';

const grades = ['أولى إعدادي', 'ثانية إعدادي', 'ثالثة إعدادي', 'أولى ثانوي', 'ثانية ثانوي', 'ثالثة ثانوي'];

export default function AdminCreateCoursePage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [course, setCourse] = useState({
    title: '', description: '', grade: '', category: '', price: '', originalPrice: '', duration: '', status: 'published'
  });
  const [modules, setModules] = useState([{ id: '1', title: '', lessons: [{ id: '1', title: '', duration: '' }] }]);

  const addModule = () => {
    setModules([...modules, { id: Date.now().toString(), title: '', lessons: [{ id: Date.now().toString() + 'l', title: '', duration: '' }] }]);
  };

  const addLesson = (moduleIndex: number) => {
    const newModules = [...modules];
    newModules[moduleIndex].lessons.push({ id: Date.now().toString(), title: '', duration: '' });
    setModules(newModules);
  };

  const removeLesson = (mi: number, li: number) => {
    const newModules = [...modules];
    newModules[mi].lessons = newModules[mi].lessons.filter((_, i) => i !== li);
    setModules(newModules);
  };

  const removeModule = (mi: number) => {
    setModules(modules.filter((_, i) => i !== mi));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('تم إضافة الكورس بنجاح!', 'success');
    router.push('/admin/courses');
  };

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <button onClick={() => router.push('/admin/courses')} className="flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6">
        <ChevronLeft size={18} /> العودة للكورسات
      </button>
      <h1 className="text-2xl font-bold text-slate-900 mb-8">إضافة كورس جديد</h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">معلومات الكورس الأساسية</h2>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">اسم الكورس</label>
              <input value={course.title} onChange={e => setCourse({...course, title: e.target.value})} required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">الوصف</label>
              <textarea value={course.description} onChange={e => setCourse({...course, description: e.target.value})} rows={3} required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الصف الدراسي</label>
              <select value={course.grade} onChange={e => setCourse({...course, grade: e.target.value})} required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none bg-white">
                <option value="">اختر الصف</option>
                {grades.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">التصنيف</label>
              <input value={course.category} onChange={e => setCourse({...course, category: e.target.value})} placeholder="مثال: ثانوي"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">السعر (ج.م)</label>
              <input type="number" value={course.price} onChange={e => setCourse({...course, price: e.target.value})} required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">السعر قبل الخصم</label>
              <input type="number" value={course.originalPrice} onChange={e => setCourse({...course, originalPrice: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">المدة</label>
              <input value={course.duration} onChange={e => setCourse({...course, duration: e.target.value})} placeholder="مثال: 18 ساعة"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الحالة</label>
              <select value={course.status} onChange={e => setCourse({...course, status: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none bg-white">
                <option value="published">منشور</option>
                <option value="draft">مسودة</option>
              </select>
            </div>
          </div>
        </div>

        {/* Modules */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">محتوى الكورس</h2>
            <button type="button" onClick={addModule}
              className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100 transition-colors flex items-center gap-2">
              <Plus size={16} /> إضافة وحدة
            </button>
          </div>
          <div className="space-y-6">
            {modules.map((module, mi) => (
              <motion.div key={module.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border border-slate-200 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-4">
                  <GripVertical size={18} className="text-slate-400" />
                  <input value={module.title} onChange={e => {
                    const newModules = [...modules];
                    newModules[mi].title = e.target.value;
                    setModules(newModules);
                  }} placeholder={`اسم الوحدة ${mi + 1}`} required
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
                  {modules.length > 1 && (
                    <button type="button" onClick={() => removeModule(mi)} className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
                <div className="space-y-3 pr-8">
                  {module.lessons.map((lesson, li) => (
                    <div key={lesson.id} className="flex items-center gap-3">
                      <span className="text-xs text-slate-400 w-6">{li + 1}.</span>
                      <input value={lesson.title} onChange={e => {
                        const newModules = [...modules];
                        newModules[mi].lessons[li].title = e.target.value;
                        setModules(newModules);
                      }} placeholder="اسم الدرس" required
                        className="flex-1 px-4 py-2 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm" />
                      <input value={lesson.duration} onChange={e => {
                        const newModules = [...modules];
                        newModules[mi].lessons[li].duration = e.target.value;
                        setModules(newModules);
                      }} placeholder="المدة" required
                        className="w-28 px-4 py-2 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm" />
                      {module.lessons.length > 1 && (
                        <button type="button" onClick={() => removeLesson(mi, li)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={() => addLesson(mi)}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                    <Plus size={14} /> إضافة درس
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <button type="submit"
          className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
          <Save size={18} /> حفظ الكورس
        </button>
      </form>
    </div>
  );
}
