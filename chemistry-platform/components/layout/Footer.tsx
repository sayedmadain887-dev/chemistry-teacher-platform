"use client";

import Link from 'next/link';
import { BookOpen, Phone, Mail, MapPin, Facebook, Youtube, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
                <BookOpen className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold text-white">أكاديمية الأستاذ</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              منصة تعليمية احترافية متخصصة في تدريس الكيمياء للمرحلة الإعدادية والثانوية مع شرح مفصل واختبارات تفاعلية.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-red-600 transition-colors">
                <Youtube size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-sky-500 transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">روابط مهمة</h3>
            <ul className="space-y-2.5">
              <li><Link href="/courses" className="text-sm hover:text-blue-400 transition-colors">الكورسات</Link></li>
              <li><Link href="/about" className="text-sm hover:text-blue-400 transition-colors">عن المدرس</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-blue-400 transition-colors">تواصل معنا</Link></li>
              <li><Link href="/faq" className="text-sm hover:text-blue-400 transition-colors">الأسئلة الشائعة</Link></li>
              <li><Link href="/login" className="text-sm hover:text-blue-400 transition-colors">تسجيل الدخول</Link></li>
            </ul>
          </div>

          {/* Grades */}
          <div>
            <h3 className="text-white font-semibold mb-4">المراحل الدراسية</h3>
            <ul className="space-y-2.5">
              <li><Link href="/courses?grade=first-prep" className="text-sm hover:text-blue-400 transition-colors">أولى إعدادي</Link></li>
              <li><Link href="/courses?grade=second-prep" className="text-sm hover:text-blue-400 transition-colors">ثانية إعدادي</Link></li>
              <li><Link href="/courses?grade=third-prep" className="text-sm hover:text-blue-400 transition-colors">ثالثة إعدادي</Link></li>
              <li><Link href="/courses?grade=first-secondary" className="text-sm hover:text-blue-400 transition-colors">أولى ثانوي</Link></li>
              <li><Link href="/courses?grade=second-secondary" className="text-sm hover:text-blue-400 transition-colors">ثانية ثانوي</Link></li>
              <li><Link href="/courses?grade=third-secondary" className="text-sm hover:text-blue-400 transition-colors">ثالثة ثانوي</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">تواصل معنا</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-blue-400" />
                <span>0100-123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-blue-400" />
                <span>info@chemistry-academy.com</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-blue-400 mt-0.5" />
                <span>القاهرة، مصر</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © 2024 أكاديمية الأستاذ. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <Link href="#" className="hover:text-slate-300 transition-colors">سياسة الخصوصية</Link>
            <Link href="#" className="hover:text-slate-300 transition-colors">شروط الاستخدام</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
