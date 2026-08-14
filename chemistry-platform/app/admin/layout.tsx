"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Users, BookOpen, FileText, GraduationCap, 
  CreditCard, Bell, MessageSquare, Settings, BarChart3, 
  Menu, X, ChevronLeft, LogOut, Search, Bell as BellIcon
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/shared/Toast';

const sidebarLinks = [
  { href: '/admin', label: 'الرئيسية', icon: LayoutDashboard },
  { href: '/admin/students', label: 'الطلاب', icon: Users },
  { href: '/admin/courses', label: 'الكورسات', icon: BookOpen },
  { href: '/admin/lessons', label: 'الدروس', icon: FileText },
  { href: '/admin/exams', label: 'الاختبارات', icon: GraduationCap },
  { href: '/admin/payments', label: 'المدفوعات', icon: CreditCard },
  { href: '/admin/announcements', label: 'الإعلانات', icon: Bell },
  { href: '/admin/analytics', label: 'الإحصائيات', icon: BarChart3 },
  { href: '/admin/settings', label: 'الإعدادات', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { logout } = useAuth();
  const { showToast } = useToast();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-slate-900 text-slate-300 flex-col sticky top-0 h-screen">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <BookOpen className="text-white" size={18} />
            </div>
            <span className="font-bold text-white">لوحة التحكم</span>
          </Link>
          <nav className="space-y-1">
            {sidebarLinks.map(link => (
              <Link key={link.href} href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  pathname === link.href ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 hover:text-white'
                }`}>
                <link.icon size={18} />
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-6">
          <button onClick={() => { logout(); showToast('تم تسجيل الخروج', 'success'); }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-slate-800 w-full transition-colors">
            <LogOut size={18} /> تسجيل الخروج
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setMobileOpen(false)}>
            <motion.div initial={{ x: 300 }} animate={{ x: 0 }} exit={{ x: 300 }}
              className="absolute right-0 top-0 h-full w-64 bg-slate-900 text-slate-300 p-6 flex flex-col" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-8">
                <span className="font-bold text-white">لوحة التحكم</span>
                <button onClick={() => setMobileOpen(false)} className="text-slate-400"><X size={20} /></button>
              </div>
              <nav className="space-y-1 flex-1">
                {sidebarLinks.map(link => (
                  <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      pathname === link.href ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 hover:text-white'
                    }`}>
                    <link.icon size={18} /> {link.label}
                  </Link>
                ))}
              </nav>
              <button onClick={() => { logout(); showToast('تم تسجيل الخروج', 'success'); }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-slate-800 w-full transition-colors">
                <LogOut size={18} /> تسجيل الخروج
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {/* Admin Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100">
                <Menu size={20} />
              </button>
              <h1 className="text-lg font-bold text-slate-900 hidden sm:block">
                {sidebarLinks.find(l => l.href === pathname)?.label || 'لوحة التحكم'}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 rounded-lg hover:bg-slate-100 transition-colors">
                <Search size={20} className="text-slate-500" />
              </button>
              <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors relative">
                <BellIcon size={20} className="text-slate-500" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
                أ
              </div>
            </div>
          </div>
          {searchOpen && (
            <div className="px-6 pb-4">
              <input autoFocus placeholder="بحث عام..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
            </div>
          )}
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
