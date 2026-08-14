"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  BookOpen, GraduationCap, Play, Star, Users, Award, 
  Clock, ChevronLeft, FlaskConical, Atom, Microscope, Beaker
} from 'lucide-react';
import { courses } from '@/data/courses';

const grades = [
  { id: 'first-prep', label: 'أولى إعدادي', count: 2, icon: BookOpen, color: 'bg-emerald-50 text-emerald-600' },
  { id: 'second-prep', label: 'ثانية إعدادي', count: 1, icon: BookOpen, color: 'bg-teal-50 text-teal-600' },
  { id: 'third-prep', label: 'ثالثة إعدادي', count: 3, icon: BookOpen, color: 'bg-cyan-50 text-cyan-600' },
  { id: 'first-secondary', label: 'أولى ثانوي', count: 4, icon: GraduationCap, color: 'bg-blue-50 text-blue-600' },
  { id: 'second-secondary', label: 'ثانية ثانوي', count: 3, icon: GraduationCap, color: 'bg-indigo-50 text-indigo-600' },
  { id: 'third-secondary', label: 'ثالثة ثانوي', count: 5, icon: GraduationCap, color: 'bg-violet-50 text-violet-600' },
];

const features = [
  { icon: Play, title: 'دروس فيديو تفاعلية', desc: 'أكثر من 200 درس فيديو بجودة عالية مع شرح مفصل' },
  { icon: FlaskConical, title: 'تجارب عملية', desc: 'شرح التجارب الكيميائية بطريقة مرئية ومبسطة' },
  { icon: Award, title: 'اختبارات تفاعلية', desc: 'اختبارات بعد كل وحدة لقياس مستوى الفهم' },
  { icon: Clock, title: 'تعلم في أي وقت', desc: 'access للدروس على مدار الساعة من أي جهاز' },
  { icon: Users, title: 'دعم مباشر', desc: 'تواصل مباشر مع الأستاذ للاستفسارات' },
  { icon: Star, title: 'محتوى متميز', desc: 'محتوى مُعد بعناية فائقة لضمان أفضل النتائج' },
];

const stats = [
  { label: 'طالب مسجل', value: '+1,200', icon: Users },
  { label: 'كورس متاح', value: '+25', icon: BookOpen },
  { label: 'درس فيديو', value: '+200', icon: Play },
  { label: 'سنوات خبرة', value: '+15', icon: Award },
];

export default function HomePage() {
  const featuredCourses = courses.slice(0, 4);

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 lg:py-28">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-indigo-200 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-right"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
                <Star size={16} fill="currentColor" />
                أفضل منصة لتعليم الكيمياء في مصر
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                افهم الكيمياء
                <span className="text-blue-600"> بطريقة مختلفة</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                انضم لأكثر من 1200 طالب يتعلمون الكيمياء بأسلوب مبسط وممتع مع أ. د. أحمد محمود، 
                خبير الكيمياء بخبرة 15 عاماً في التدريس.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link 
                  href="/courses"
                  className="px-8 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                >
                  ابدأ التعلم الآن
                </Link>
                <Link 
                  href="/about"
                  className="px-8 py-3.5 rounded-xl bg-white text-slate-700 font-semibold border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  تعرف على المدرس
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-4 justify-center lg:justify-start">
                <div className="flex -space-x-3 space-x-reverse">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" 
                      style={{backgroundImage: `url(https://i.pravatar.cc/100?img=${i+10})`, backgroundSize: 'cover'}} />
                  ))}
                </div>
                <div className="text-sm">
                  <span className="font-bold text-slate-900">+1,200</span>
                  <span className="text-slate-500"> طالب سعيد</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80" 
                  alt="Chemistry Lab"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-6 right-6 left-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                      <Play size={24} className="text-white mr-0.5" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">شاهد الدرس التجريبي</p>
                      <p className="text-sm text-slate-500">مجاناً - 15 دقيقة</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating cards */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Award className="text-amber-600" size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">+15 سنة</p>
                    <p className="text-xs text-slate-500">خبرة تدريس</p>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <Users className="text-emerald-600" size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">98%</p>
                    <p className="text-xs text-slate-500">نسبة النجاح</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-slate-50"
              >
                <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Grades Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">اختر مرحلتك الدراسية</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">كورسات مصممة خصيصاً لكل مرحلة دراسية مع محتوى يتناسب مع مستواك</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grades.map((grade, i) => (
              <motion.div
                key={grade.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/courses?grade=${grade.id}`}>
                  <div className="group p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all bg-white">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl ${grade.color} flex items-center justify-center`}>
                        <grade.icon size={24} />
                      </div>
                      <span className="text-sm text-slate-400">{grade.count} كورس</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{grade.label}</h3>
                    <p className="text-sm text-slate-500 mb-4">كورسات متخصصة للصف {grade.label}</p>
                    <div className="flex items-center text-blue-600 text-sm font-medium">
                      استكشف الكورسات
                      <ChevronLeft size={16} className="mr-1 group-hover:-translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">أحدث الكورسات</h2>
              <p className="text-slate-500">اكتشف أحدث الكورسات المتاحة على المنصة</p>
            </div>
            <Link 
              href="/courses"
              className="hidden md:flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700"
            >
              عرض جميع الكورسات
              <ChevronLeft size={20} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/courses/${course.id}`}>
                  <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all">
                    <div className="relative h-48 overflow-hidden">
                      <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-slate-700">
                        {course.gradeLabel}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">{course.title}</h3>
                      <p className="text-sm text-slate-500 mb-4 line-clamp-2">{course.description}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                        <span className="flex items-center gap-1"><Play size={14} /> {course.lessonsCount} درس</span>
                        <span className="flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-blue-600">{course.price} ج.م</span>
                          {course.originalPrice && (
                            <span className="text-sm text-slate-400 line-through">{course.originalPrice} ج.م</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-amber-500">
                          <Star size={14} fill="currentColor" />
                          <span className="text-sm font-medium">{course.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link 
              href="/courses"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium"
            >
              عرض جميع الكورسات
              <ChevronLeft size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">لماذا تختار أكاديمية الأستاذ؟</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">نقدم لك تجربة تعليمية فريدة مع مميزات تساعدك على التفوق في الكيمياء</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-slate-50 hover:bg-blue-50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <feature.icon className="text-blue-600 group-hover:text-white transition-colors" size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teacher Preview */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80" 
                  alt="Teacher"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">أ. د. أحمد محمود</h2>
              <p className="text-blue-100 text-lg leading-relaxed mb-8">
                أستاذ الكيمياء بخبرة 15 عاماً في تدريس الكيمياء للمرحلة الإعدادية والثانوية. 
                حاصل على دكتوراه في الكيمياء العضوية من جامعة القاهرة. 
                يؤمن بأن الكيمياء ليست مجرد معادلات، بل هي فهم عميق للعالم من حولنا.
              </p>
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <p className="text-3xl font-bold">+15</p>
                  <p className="text-sm text-blue-200">سنة خبرة</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">+1200</p>
                  <p className="text-sm text-blue-200">طالب</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">+25</p>
                  <p className="text-sm text-blue-200">كورس</p>
                </div>
              </div>
              <Link 
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-blue-600 font-semibold hover:bg-blue-50 transition-colors"
              >
                تعرف أكثر على المدرس
                <ChevronLeft size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">ابدأ رحلتك في تعلم الكيمياء اليوم</h2>
            <p className="text-slate-500 mb-8 max-w-xl mx-auto">
              انضم لآلاف الطلاب الذين يتعلمون الكيمياء بأسلوب مبسط وممتع. سجل الآن واحصل على خصم 20% على أول كورس.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/register"
                className="px-8 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
              >
                إنشاء حساب مجاني
              </Link>
              <Link 
                href="/courses"
                className="px-8 py-3.5 rounded-xl bg-white text-slate-700 font-semibold border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                استكشف الكورسات
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
