"use client";

import { motion } from 'framer-motion';
import { Award, Users, BookOpen, Star, GraduationCap, Clock, Heart, Target } from 'lucide-react';

const achievements = [
  { icon: Award, label: 'جائزة أفضل مدرس كيمياء', year: '2023' },
  { icon: GraduationCap, label: 'دكتوراه في الكيمياء العضوية', year: '2015' },
  { icon: BookOpen, label: 'مؤلف 5 كتب في الكيمياء', year: '2020' },
  { icon: Target, label: 'نسبة نجاح 98%', year: 'مستمر' },
];

const whyChoose = [
  { icon: Heart, title: 'شغف بالتدريس', desc: 'أؤمن بأن كل طالب يستطيع فهم الكيمياء إذا تم شرحها بالطريقة الصحيحة' },
  { icon: Target, title: 'نهج مخصص', desc: 'أتكيف مع مستوى كل طالب وأقدم شرحاً يناسب فهمه' },
  { icon: Clock, title: 'متابعة مستمرة', desc: 'متابعة يومية للطلاب وحل استفساراتهم في أي وقت' },
  { icon: Star, title: 'نتائج مثبتة', desc: 'تاريخ حافل بالنجاحات والطلاب المتفوقين في الكيمياء' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">عن المدرس</h1>
          <p className="text-slate-500">تعرف على أ. د. أحمد محمود وخبراته في تدريس الكيمياء</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80" alt="Teacher" className="w-full h-[500px] object-cover" />
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
              <Star size={14} fill="currentColor" />
              أستاذ كيمياء خبير
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">أ. د. أحمد محمود</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              أستاذ الكيمياء بخبرة تزيد عن 15 عاماً في تدريس الكيمياء للمرحلة الإعدادية والثانوية. 
              حاصل على دكتوراه في الكيمياء العضوية من جامعة القاهرة، ومؤلف لعدة كتب في الكيمياء.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              أؤمن بأن الكيمياء ليست مجرد معادلات وقوانين، بل هي فهم عميق للعالم من حولنا. 
              هدفي هو جعل كل طالب يحب الكيمياء ويفهمها بعمق، لا أن يحفظها فقط.
            </p>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-white rounded-2xl border border-slate-200">
                <p className="text-2xl font-bold text-blue-600">+15</p>
                <p className="text-xs text-slate-500 mt-1">سنة خبرة</p>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl border border-slate-200">
                <p className="text-2xl font-bold text-blue-600">+1200</p>
                <p className="text-xs text-slate-500 mt-1">طالب</p>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl border border-slate-200">
                <p className="text-2xl font-bold text-blue-600">+25</p>
                <p className="text-xs text-slate-500 mt-1">كورس</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Achievements */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">الإنجازات</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((ach, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl border border-slate-200 p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <ach.icon className="text-blue-600" size={24} />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">{ach.label}</h3>
                <p className="text-sm text-slate-500">{ach.year}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why Choose */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">لماذا يختار الطلاب المدرس؟</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {whyChoose.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                  <item.icon className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
