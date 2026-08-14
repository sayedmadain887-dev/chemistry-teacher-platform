"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Eye, Pencil, Trash2, X, CheckCircle, UserPlus } from 'lucide-react';
import { students } from '@/data/students';
import { useToast } from '@/components/shared/Toast';

const grades = ['الكل', 'أولى إعدادي', 'ثانية إعدادي', 'ثالثة إعدادي', 'أولى ثانوي', 'ثانية ثانوي', 'ثالثة ثانوي'];

export default function AdminStudentsPage() {
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [filterGrade, setFilterGrade] = useState('الكل');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: '', email: '', phone: '', grade: '', password: '' });

  const filtered = students.filter(s => {
    const matchSearch = s.name.includes(search) || s.email.includes(search) || s.phone.includes(search);
    const matchGrade = filterGrade === 'الكل' || s.grade === filterGrade;
    return matchSearch && matchGrade;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setShowAddModal(false);
    showToast('تم إضافة الطالب بنجاح!', 'success');
    setNewStudent({ name: '', email: '', phone: '', grade: '', password: '' });
  };

  const handleDelete = () => {
    showToast('تم حذف الطالب بنجاح!', 'success');
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">إدارة الطلاب</h1>
          <p className="text-slate-500">إدارة ومراقبة جميع الطلاب المسجلين</p>
        </div>
        <button onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Plus size={18} /> إضافة طالب
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="بحث عن ط..."
            className="w-full pr-10 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white" />
        </div>
        <select value={filterGrade} onChange={e => setFilterGrade(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-blue-500 outline-none">
          {grades.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الطالب</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الصف</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الكورسات</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الحالة</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">تاريخ الانضمام</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((student, i) => (
                <motion.tr key={student.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{student.name}</p>
                        <p className="text-xs text-slate-500">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{student.grade}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{student.courses.length}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      student.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {student.status === 'active' ? 'نشط' : 'غير نشط'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{student.joinedAt}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"><Eye size={16} /></button>
                      <button className="p-1.5 rounded-lg hover:bg-amber-50 text-amber-600 transition-colors"><Pencil size={16} /></button>
                      <button onClick={handleDelete} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600 transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">لا توجد نتائج</p>
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900">إضافة طالب جديد</h2>
              <button onClick={() => setShowAddModal(false)} className="p-1 rounded-lg hover:bg-slate-100"><X size={20} /></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              <input placeholder="الاسم" value={newStudent.name} onChange={e => setNewStudent({...newStudent, name: e.target.value})} required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
              <input type="email" placeholder="البريد الإلكتروني" value={newStudent.email} onChange={e => setNewStudent({...newStudent, email: e.target.value})} required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
              <input placeholder="رقم الهاتف" value={newStudent.phone} onChange={e => setNewStudent({...newStudent, phone: e.target.value})} required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
              <select value={newStudent.grade} onChange={e => setNewStudent({...newStudent, grade: e.target.value})} required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none bg-white">
                <option value="">اختر الصف</option>
                {grades.slice(1).map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              <input type="password" placeholder="كلمة المرور" value={newStudent.password} onChange={e => setNewStudent({...newStudent, password: e.target.value})} required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
              <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                <UserPlus size={18} /> إضافة الطالب
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
