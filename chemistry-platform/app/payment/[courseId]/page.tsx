"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CreditCard, Upload, CheckCircle, ChevronLeft, User, BookOpen, Hash, ImageIcon } from 'lucide-react';
import { getCourseById } from '@/data/courses';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/shared/Toast';

export default function PaymentPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isLoggedIn } = useAuth();
  const { showToast } = useToast();
  const course = getCourseById(params.courseId as string);

  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);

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

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">يجب تسجيل الدخول أولاً</h1>
          <Link href="/login" className="text-blue-600 hover:underline">تسجيل الدخول</Link>
        </div>
      </div>
    );
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReceiptImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiptImage) {
      showToast('يرجى رفع صورة إيصال الدفع', 'error');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setPaid(true);
    showToast('تم إرسال طلب الدفع بنجاح!', 'success');

    const payments = JSON.parse(localStorage.getItem('pending_payments') || '[]');
    payments.push({
      id: Date.now().toString(),
      studentId: user?.id || 'unknown',
      studentName: user?.name || 'غير معروف',
      courseId: course.id,
      courseName: course.title,
      amount: course.price,
      receiptImage,
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    });
    localStorage.setItem('pending_payments', JSON.stringify(payments));
  };

  if (paid) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-3xl border border-slate-200 p-8 text-center max-w-md w-full">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={40} className="text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">تم إرسال طلب الدفع!</h2>
          <p className="text-slate-500 mb-6">سيتم مراجعة طلبك وتفعيل الكورس قريباً</p>
          <div className="bg-slate-50 rounded-xl p-4 mb-6 text-right">
            <p className="text-sm"><span className="text-slate-500">الكورس:</span> <span className="font-medium">{course.title}</span></p>
            <p className="text-sm"><span className="text-slate-500">المبلغ:</span> <span className="font-medium">{course.price} ج.م</span></p>
            <p className="text-sm"><span className="text-slate-500">رقم الطلب:</span> <span className="font-medium">#{Date.now().toString().slice(-6)}</span></p>
          </div>
          <div className="flex gap-3">
            <Link href="/dashboard/courses" className="flex-1 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors">
              كورساتي
            </Link>
            <Link href="/courses" className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors">
              المزيد من الكورسات
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Link href={`/courses/${course.id}`} className="flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6">
          <ChevronLeft size={18} /> العودة لتفاصيل الكورس
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
            <h1 className="text-xl font-bold mb-1">إتمام عملية الدفع</h1>
            <p className="text-blue-100 text-sm">أكمل بياناتك لإتمام اشتراكك في الكورس</p>
          </div>

          <div className="p-6">
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl mb-6">
              <img src={course.image} alt={course.title} className="w-20 h-20 rounded-xl object-cover" />
              <div className="flex-1">
                <h3 className="font-bold text-slate-900">{course.title}</h3>
                <p className="text-sm text-slate-500">{course.instructor}</p>
                <p className="text-lg font-bold text-blue-600 mt-1">{course.price} ج.م</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <h3 className="font-bold text-slate-900">بيانات الطالب</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative">
                  <User size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input value={user?.name || ''} readOnly
                    className="w-full pr-10 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 text-sm" />
                </div>
                <div className="relative">
                  <Hash size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input value={`رقم الطالب: ${user?.id || '---'}`} readOnly
                    className="w-full pr-10 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 text-sm" />
                </div>
              </div>
            </div>

            <form onSubmit={handlePayment} className="space-y-5">
              <div>
                <h3 className="font-bold text-slate-900 mb-3">رفع إيصال الدفع</h3>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
                  {receiptImage ? (
                    <div className="relative">
                      <img src={receiptImage} alt="Receipt" className="max-h-48 mx-auto rounded-lg" />
                      <button type="button" onClick={() => setReceiptImage(null)}
                        className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 text-lg">
                        ×
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer block">
                      <ImageIcon size={40} className="text-slate-400 mx-auto mb-3" />
                      <p className="text-sm text-slate-600 mb-1">اضغط هنا لرفع صورة إيصال الدفع</p>
                      <p className="text-xs text-slate-400">JPG, PNG, PDF</p>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  )}
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <p className="text-sm text-amber-800">
                  <span className="font-bold">ملاحظة:</span> بعد رفع إيصال الدفع، سيتم مراجعة طلبك من قبل الإدارة وتفعيل الكورس خلال 24 ساعة.
                </p>
              </div>

              <button type="submit" disabled={loading}
                className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <><CreditCard size={18} /> تأكيد الدفع</>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
