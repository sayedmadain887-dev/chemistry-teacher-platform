"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Users, BookOpen, FileText, CreditCard, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const stats = [
  { label: 'إجمالي الطلاب', value: '1,247', change: '+12%', up: true, icon: Users, color: 'bg-blue-50 text-blue-600' },
  { label: 'إجمالي الكورسات', value: '25', change: '+3', up: true, icon: BookOpen, color: 'bg-emerald-50 text-emerald-600' },
  { label: 'إجمالي الدروس', value: '312', change: '+18', up: true, icon: FileText, color: 'bg-amber-50 text-amber-600' },
  { label: 'إجمالي الإيرادات', value: '45,200 ج.م', change: '+8%', up: true, icon: CreditCard, color: 'bg-violet-50 text-violet-600' },
];

const recentStudents = [
  { name: 'أحمد محمد', email: 'ahmed@example.com', grade: 'أولى ثانوي', date: '2024-12-10' },
  { name: 'سارة علي', email: 'sara@example.com', grade: 'ثانية ثانوي', date: '2024-12-09' },
  { name: 'محمد يوسف', email: 'mohamed@example.com', grade: 'ثالثة ثانوي', date: '2024-12-08' },
  { name: 'فاطمة أحمد', email: 'fatima@example.com', grade: 'ثالثة إعدادي', date: '2024-12-07' },
];

const recentPayments = [
  { student: 'أحمد محمد', course: 'كيمياء أولى ثانوي', amount: 299, date: '2024-12-10' },
  { student: 'سارة علي', course: 'كيمياء ثانية ثانوي', amount: 349, date: '2024-12-09' },
  { student: 'محمد يوسف', course: 'كيمياء ثالثة ثانوي', amount: 399, date: '2024-12-08' },
];

export default function AdminHomePage() {
  return (
    <div className="p-6 lg:p-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">لوحة التحكم</h1>
        <p className="text-slate-500">نظرة عامة على أداء المنصة</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon size={20} />
              </div>
              <span className={`flex items-center gap-1 text-xs font-medium ${stat.up ? 'text-emerald-600' : 'text-red-600'}`}>
                {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Charts Placeholder */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">نمو الطلاب</h2>
          <div className="h-64 flex items-end justify-between gap-2">
            {['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'].map((month, i) => (
              <div key={month} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-blue-100 rounded-t-lg relative" style={{ height: `${[30, 45, 35, 50, 40, 55, 60, 45, 70, 65, 80, 85][i]}%` }}>
                  <div className="absolute bottom-0 left-0 right-0 bg-blue-600 rounded-t-lg" style={{ height: '100%' }} />
                </div>
                <span className="text-xs text-slate-500">{month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">الإيرادات الشهرية</h2>
          <div className="h-64 flex items-end justify-between gap-2">
            {['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'].map((month, i) => (
              <div key={month} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-emerald-100 rounded-t-lg relative" style={{ height: `${[20, 35, 25, 40, 30, 45, 50, 35, 60, 55, 70, 75][i]}%` }}>
                  <div className="absolute bottom-0 left-0 right-0 bg-emerald-500 rounded-t-lg" style={{ height: '100%' }} />
                </div>
                <span className="text-xs text-slate-500">{month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        {/* Recent Students */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">أحدث الطلاب</h2>
            <Link href="/admin/students" className="text-sm text-blue-600 hover:underline">عرض الكل</Link>
          </div>
          <div className="space-y-3">
            {recentStudents.map((student, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                  {student.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 text-sm">{student.name}</p>
                  <p className="text-xs text-slate-500">{student.email}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500">{student.grade}</span>
                  <p className="text-xs text-slate-400">{student.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Payments */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">أحدث المدفوعات</h2>
            <Link href="/admin/payments" className="text-sm text-blue-600 hover:underline">عرض الكل</Link>
          </div>
          <div className="space-y-3">
            {recentPayments.map((payment, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                  <CreditCard size={18} className="text-emerald-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 text-sm">{payment.student}</p>
                  <p className="text-xs text-slate-500">{payment.course}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-emerald-600 text-sm">+{payment.amount} ج.م</p>
                  <p className="text-xs text-slate-400">{payment.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
