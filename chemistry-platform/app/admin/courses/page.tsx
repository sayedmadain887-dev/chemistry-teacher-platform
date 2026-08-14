"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Eye, Pencil, Trash2, Search, X, Play, FileText, CheckCircle, Lock, Upload, Video, BookOpen } from 'lucide-react';
import { courses } from '@/data/courses';
import { useToast } from '@/components/shared/Toast';

export default function AdminCoursesPage() {
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [viewCourse, setViewCourse] = useState<any>(null);
  const [addLessonCourse, setAddLessonCourse] = useState<any>(null);
  const [addLessonModule, setAddLessonModule] = useState('');
  const [newLesson, setNewLesson] = useState({ title: '', duration: '', type: 'video', file: null as string | null });

  const filtered = courses.filter(c => {
    const matchSearch = c.title.includes(search);
    const matchStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleDelete = () => {
    showToast('تم حذف الكورس بنجاح!', 'success');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewLesson({ ...newLesson, file: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('تم إضافة الدرس بنجاح!', 'success');
    setAddLessonCourse(null);
    setNewLesson({ title: '', duration: '', type: 'video', file: null });
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">إدارة الكورسات</h1>
          <p className="text-slate-500">إدارة جميع الكورسات على المنصة</p>
        </div>
        <Link href="/admin/courses/create"
          className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Plus size={18} /> إضافة كورس
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="بحث عن كورس..."
            className="w-full pr-10 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white" />
        </div>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-blue-500 outline-none">
          <option value="all">جميع الحالات</option>
          <option value="published">منشور</option>
          <option value="draft">مسودة</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((course, i) => (
          <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden group">
            <div className="relative h-40">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3">
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                  course.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                }`}>
                  {course.status === 'published' ? 'منشور' : 'مسودة'}
                </span>
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-bold text-slate-900 mb-2">{course.title}</h3>
              <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                <span>{course.gradeLabel}</span>
                <span>{course.lessonsCount} درس</span>
                <span>{course.price} ج.م</span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setViewCourse(course)}
                  className="flex-1 py-2 rounded-lg bg-blue-50 text-blue-600 text-xs font-medium hover:bg-blue-100 transition-colors flex items-center justify-center gap-1">
                  <Eye size={14} /> عرض
                </button>
                <button className="flex-1 py-2 rounded-lg bg-amber-50 text-amber-600 text-xs font-medium hover:bg-amber-100 transition-colors flex items-center justify-center gap-1">
                  <Pencil size={14} /> تعديل
                </button>
                <button onClick={handleDelete} className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View Course Modal */}
      <AnimatePresence>
        {viewCourse && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setViewCourse(null)}>
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl w-full max-w-3xl max-h-[85vh] overflow-hidden" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{viewCourse.title}</h2>
                  <p className="text-sm text-slate-500">{viewCourse.gradeLabel} | {viewCourse.lessonsCount} درس</p>
                </div>
                <button onClick={() => setViewCourse(null)} className="p-2 rounded-lg hover:bg-slate-100">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                <div className="space-y-4">
                  {viewCourse.modules.map((module: any, mi: number) => (
                    <div key={module.id} className="border border-slate-200 rounded-xl overflow-hidden">
                      <div className="bg-slate-50 px-4 py-3 flex items-center justify-between">
                        <h3 className="font-semibold text-slate-900">{module.title}</h3>
                        <button onClick={() => { setAddLessonCourse(viewCourse); setAddLessonModule(module.id); setViewCourse(null); }}
                          className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                          <Plus size={14} /> إضافة درس
                        </button>
                      </div>
                      <div className="divide-y divide-slate-100">
                        {module.lessons.map((lesson: any, li: number) => (
                          <div key={lesson.id} className="px-4 py-3 flex items-center gap-3 hover:bg-slate-50">
                            <div className="w-6 h-6 flex items-center justify-center">
                              {lesson.status === 'completed' ? <CheckCircle size={16} className="text-emerald-500" /> :
                               lesson.status === 'locked' ? <Lock size={14} className="text-slate-300" /> :
                               <Play size={14} className="text-blue-500" />}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-slate-900">{li + 1}. {lesson.title}</p>
                              <p className="text-xs text-slate-500">{lesson.description}</p>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-slate-400">
                              <span className="flex items-center gap-1"><Play size={12} /> {lesson.duration}</span>
                              <span className="px-2 py-0.5 rounded bg-slate-100">{lesson.type === 'video' ? 'فيديو' : lesson.type === 'pdf' ? 'PDF' : 'اختبار'}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Lesson Modal */}
      <AnimatePresence>
        {addLessonCourse && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setAddLessonCourse(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-slate-900">إضافة درس جديد</h2>
                <button onClick={() => setAddLessonCourse(null)} className="p-1 rounded-lg hover:bg-slate-100"><X size={20} /></button>
              </div>
              <form onSubmit={handleAddLesson} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">اسم الدرس</label>
                  <input value={newLesson.title} onChange={e => setNewLesson({...newLesson, title: e.target.value})} required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">المدة</label>
                  <input value={newLesson.duration} onChange={e => setNewLesson({...newLesson, duration: e.target.value})} placeholder="15:00" required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">نوع المحتوى</label>
                  <select value={newLesson.type} onChange={e => setNewLesson({...newLesson, type: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none bg-white">
                    <option value="video">فيديو</option>
                    <option value="pdf">PDF / ملف</option>
                    <option value="quiz">واجب / اختبار</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">رفع الملف</label>
                  <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors">
                    {newLesson.file ? (
                      <div className="relative inline-block">
                        {newLesson.type === 'video' ? (
                          <Video size={40} className="text-blue-600 mx-auto" />
                        ) : (
                          <FileText size={40} className="text-amber-600 mx-auto" />
                        )}
                        <p className="text-sm text-slate-600 mt-2">تم رفع الملف</p>
                        <button type="button" onClick={() => setNewLesson({...newLesson, file: null})}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs">×</button>
                      </div>
                    ) : (
                      <label className="cursor-pointer block">
                        <Upload size={32} className="text-slate-400 mx-auto mb-2" />
                        <p className="text-sm text-slate-600">اضغط لرفع {newLesson.type === 'video' ? 'فيديو' : newLesson.type === 'pdf' ? 'PDF' : 'ملف الواجب'}</p>
                        <input type="file" accept={newLesson.type === 'video' ? 'video/*' : newLesson.type === 'pdf' ? '.pdf' : '*'} onChange={handleFileUpload} className="hidden" />
                      </label>
                    )}
                  </div>
                </div>
                <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                  <Plus size={18} /> إضافة الدرس
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
