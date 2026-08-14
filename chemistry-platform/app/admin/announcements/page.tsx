"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Bell, CheckCircle, XCircle } from 'lucide-react';
import { announcements } from '@/data/announcements';
import { useToast } from '@/components/shared/Toast';

export default function AdminAnnouncementsPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState(announcements);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAnn, setNewAnn] = useState({ title: '', content: '' });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem = { id: Date.now().toString(), ...newAnn, date: new Date().toISOString().split('T')[0], status: 'published' as const };
    setItems([newItem, ...items]);
    setShowAddModal(false);
    setNewAnn({ title: '', content: '' });
    showToast('تم إضافة الإعلان بنجاح!', 'success');
  };

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id));
    showToast('تم حذف الإعلان!', 'success');
  };

  const toggleStatus = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, status: i.status === 'published' ? 'draft' : 'published' } : i));
    showToast('تم تغيير حالة الإعلان!', 'success');
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">إدارة الإعلانات</h1>
          <p className="text-slate-500">إدارة الإعلانات والتنبيهات على المنصة</p>
        </div>
        <button onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Plus size={18} /> إضافة إعلان
        </button>
      </div>

      <div className="space-y-4">
        {items.map((item, i) => (
          <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                  <Bell size={20} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-500 mb-2">{item.content}</p>
                  <p className="text-xs text-slate-400">{item.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleStatus(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    item.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                  {item.status === 'published' ? 'منشور' : 'مسودة'}
                </button>
                <button className="p-2 rounded-lg hover:bg-amber-50 text-amber-600 transition-colors"><Pencil size={16} /></button>
                <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-lg font-bold text-slate-900 mb-6">إضافة إعلان جديد</h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <input placeholder="عنوان الإعلان" value={newAnn.title} onChange={e => setNewAnn({...newAnn, title: e.target.value})} required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
              <textarea placeholder="محتوى الإعلان" value={newAnn.content} onChange={e => setNewAnn({...newAnn, content: e.target.value})} rows={4} required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none resize-none" />
              <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors">
                نشر الإعلان
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
