"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Play, Clock, Users, Star, ChevronLeft, Lock, CheckCircle, 
  Circle, BookOpen, Award, ShoppingCart, Heart, Share2, FileText
} from 'lucide-react';
import { getCourseById } from '@/data/courses';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/shared/Toast';

export default function CourseDetailPage() {
  const params = useParams();
  const course = getCourseById(params.id as string);
  const { isLoggedIn } = useAuth();
  const { showToast } = useToast();
  const [activeModule, setActiveModule] = useState(0);
  const [isEnrolled, setIsEnrolled] = useState(false);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">الكورس غير موجود</h1>
          <Link href="/courses" className="text-blue-600 hover:underline">العودة للكورسات</Link>
        </div>
      </div>
    );
  }

  const handleEnroll = () => {
    if (!isLoggedIn) {
      showToast('يجب تسجيل الدخول أولاً', 'info');
      return;
    }
    // Redirect to payment page
    window.location.href = `/payment/${course.id}`;
  };

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Course Hero */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
            <Link href="/" className="hover:text-blue-600">الرئيسية</Link>
            <ChevronLeft size={14} />
            <Link href="/courses" className="hover:text-blue-600">الكورسات</Link>
            <ChevronLeft size={14} />
            <span className="text-slate-900">{course.title}</span>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">{course.gradeLabel}</span>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium">{course.level}</span>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-medium">{course.category}</span>
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mb-4">{course.title}</h1>
              <p className="text-slate-600 leading-relaxed mb-6">{course.description}</p>
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500">
                <span className="flex items-center gap-2"><Users size={16} /> {course.enrolled} طالب مسجل</span>
                <span className="flex items-center gap-2"><Play size={16} /> {totalLessons} درس</span>
                <span className="flex items-center gap-2"><Clock size={16} /> {course.duration}</span>
                <span className="flex items-center gap-2"><Star size={16} className="text-amber-500" fill="currentColor" /> {course.rating}</span>
              </div>
            </div>
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm sticky top-24">
                <div className="relative rounded-xl overflow-hidden mb-4">
                  <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                      <Play size={24} className="text-blue-600 mr-0.5" />
                    </div>
                  </div>
                </div>
                <div className="flex items-end gap-3 mb-4">
                  <span className="text-3xl font-bold text-blue-600">{course.price} ج.م</span>
                  {course.originalPrice && (
                    <span className="text-lg text-slate-400 line-through">{course.originalPrice} ج.م</span>
                  )}
                </div>
                {isEnrolled ? (
                  <Link 
                    href={`/dashboard/lessons/${course.modules[0]?.lessons[0]?.id}`}
                    className="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold text-center block hover:bg-emerald-700 transition-colors"
                  >
                    ابدأ التعلم الآن
                  </Link>
                ) : (
                  <button 
                    onClick={handleEnroll}
                    className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={18} />
                    اشترك الآن
                  </button>
                )}
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-2">
                    <Heart size={18} /> حفظ
                  </button>
                  <button className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-2">
                    <Share2 size={18} /> مشاركة
                  </button>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500">المدرس</span><span className="font-medium">{course.instructor}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">المدة</span><span className="font-medium">{course.duration}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">عدد الدروس</span><span className="font-medium">{totalLessons} درس</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">اللغة</span><span className="font-medium">العربية</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">الوصول</span><span className="font-medium">مدى الحياة</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900 mb-6">محتوى الكورس</h2>
            <div className="space-y-4">
              {course.modules.map((module, mi) => (
                <div key={module.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  <button
                    onClick={() => setActiveModule(activeModule === mi ? -1 : mi)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">
                        {mi + 1}
                      </div>
                      <div className="text-right">
                        <h3 className="font-semibold text-slate-900">{module.title}</h3>
                        <p className="text-xs text-slate-500">{module.lessons.length} درس</p>
                      </div>
                    </div>
                    <ChevronLeft size={18} className={`text-slate-400 transition-transform ${activeModule === mi ? '-rotate-90' : ''}`} />
                  </button>
                  {activeModule === mi && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      className="border-t border-slate-100"
                    >
                      {module.lessons.map((lesson, li) => (
                        <div key={lesson.id} className="px-6 py-3 flex items-center gap-4 hover:bg-slate-50 border-b border-slate-50 last:border-0">
                          <div className="w-6 h-6 flex items-center justify-center">
                            {lesson.status === 'completed' ? (
                              <CheckCircle size={18} className="text-emerald-500" />
                            ) : lesson.status === 'in-progress' ? (
                              <Circle size={18} className="text-blue-500" />
                            ) : (
                              <Lock size={18} className="text-slate-300" />
                            )}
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
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="font-bold text-slate-900 mb-4">ما سيتعلمه الطالب</h3>
              <ul className="space-y-3">
                {['فهم المفاهيم الأساسية في الكيمياء', 'حل المسائل الكيميائية بسهولة', 'الاستعداد الجيد للامتحانات', 'تطبيقات عملية للكيمياء في الحياة'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <CheckCircle size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
