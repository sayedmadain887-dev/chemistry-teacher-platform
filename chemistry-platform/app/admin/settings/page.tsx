"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Upload, Globe, Palette } from 'lucide-react';
import { useToast } from '@/components/shared/Toast';

export default function AdminSettingsPage() {
  const { showToast } = useToast();
  const [settings, setSettings] = useState({
    platformName: 'أكاديمية الأستاذ',
    teacherName: 'أ. د. أحمد محمود',
    email: 'info@chemistry-academy.com',
    phone: '0100-123-4567',
    whatsapp: '0100-123-4567',
    facebook: 'https://facebook.com/chemistry-academy',
    youtube: 'https://youtube.com/chemistry-academy',
    instagram: 'https://instagram.com/chemistry-academy',
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('تم حفظ الإعدادات بنجاح!', 'success');
  };

  return (
    <div className="p-6 lg:p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">إعدادات المنصة</h1>
        <p className="text-slate-500">إدارة إعدادات المنصة العامة</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">معلومات المنصة</h2>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">اسم المنصة</label>
              <input value={settings.platformName} onChange={e => setSettings({...settings, platformName: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">اسم المدرس</label>
              <input value={settings.teacherName} onChange={e => setSettings({...settings, teacherName: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all" />
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">البريد الإلكتروني</label>
                <input type="email" value={settings.email} onChange={e => setSettings({...settings, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">رقم الهاتف</label>
                <input value={settings.phone} onChange={e => setSettings({...settings, phone: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">واتساب</label>
              <input value={settings.whatsapp} onChange={e => setSettings({...settings, whatsapp: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all" />
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">روابط التواصل الاجتماعي</h2>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">فيسبوك</label>
              <input value={settings.facebook} onChange={e => setSettings({...settings, facebook: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">يوتيوب</label>
              <input value={settings.youtube} onChange={e => setSettings({...settings, youtube: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">انستغرام</label>
              <input value={settings.instagram} onChange={e => setSettings({...settings, instagram: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all" />
            </div>
          </div>
        </motion.div>

        <button type="submit"
          className="px-8 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Save size={18} /> حفظ الإعدادات
        </button>
      </form>
    </div>
  );
}
