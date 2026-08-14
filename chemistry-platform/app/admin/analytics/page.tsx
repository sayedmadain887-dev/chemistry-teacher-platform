"use client";

import { motion } from 'framer-motion';
import { Users, BookOpen, TrendingUp, Award, Clock, Target } from 'lucide-react';

const stats = [
  { label: 'إجمالي الطلاب', value: '1,247', change: '+12%', icon: Users, color: 'bg-blue-50 text-blue-600' },
  { label: 'الكورسات النشطة', value: '22', change: '+3', icon: BookOpen, color: 'bg-emerald-50 text-emerald-600' },
  { label: 'معدل الإكمال', value: '68%', change: '+5%', icon: Target, color: 'bg-amber-50 text-amber-600' },
  { label: 'متوسط الدرجات', value: '82%', change: '+3%', icon: Award, color: 'bg-violet-50 text-violet-600' },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">الإحصائيات والتحليلات</h1>
        <p className="text-slate-500">تحليل أداء المنصة والطلاب</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
              <stat.icon size={20} />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
            <span className="text-xs text-emerald-600 font-medium">{stat.change}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">الطلاب الجدد شهرياً</h2>
          <div className="h-64 flex items-end justify-between gap-2">
            {['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'].map((m, i) => (
              <div key={m} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-blue-100 rounded-t-lg relative" style={{ height: `${[20, 35, 28, 45, 38, 52, 48, 42, 58, 55, 68, 72][i]}%` }}>
                  <div className="absolute bottom-0 left-0 right-0 bg-blue-600 rounded-t-lg" style={{ height: '100%' }} />
                </div>
                <span className="text-xs text-slate-500">{m}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">الإيرادات الشهرية</h2>
          <div className="h-64 flex items-end justify-between gap-2">
            {['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'].map((m, i) => (
              <div key={m} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-emerald-100 rounded-t-lg relative" style={{ height: `${[15, 30, 22, 38, 32, 48, 42, 35, 55, 50, 65, 70][i]}%` }}>
                  <div className="absolute bottom-0 left-0 right-0 bg-emerald-500 rounded-t-lg" style={{ height: '100%' }} />
                </div>
                <span className="text-xs text-slate-500">{m}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">الاشتراكات حسب الكورس</h2>
          <div className="space-y-4">
            {['كيمياء أولى ثانوي', 'كيمياء ثانية ثانوي', 'كيمياء ثالثة ثانوي', 'كيمياء ثالثة إعدادي', 'مراجعة ليلة الامتحان'].map((c, i) => (
              <div key={c}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-700">{c}</span>
                  <span className="text-sm font-medium text-slate-900">{[156, 132, 198, 245, 312][i]} طالب</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${[50, 42, 63, 78, 100][i]}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">أداء الاختبارات</h2>
          <div className="space-y-4">
            {['اختبار الوحدة الأولى', 'اختبار الاتزان', 'اختبار الكيمياء العضوية', 'اختبار شهري', 'اختبار تجريبي'].map((e, i) => (
              <div key={e}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-700">{e}</span>
                  <span className="text-sm font-medium text-slate-900">{[85, 78, 92, 88, 75][i]}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-violet-500 rounded-full" style={{ width: `${[85, 78, 92, 88, 75][i]}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
