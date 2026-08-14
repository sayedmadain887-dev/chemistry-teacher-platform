"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CreditCard, CheckCircle, XCircle, Clock, Eye, User, Hash, ImageIcon, X } from 'lucide-react';
import { payments as mockPayments } from '@/data/payments';
import { useToast } from '@/components/shared/Toast';

const statusConfig = {
  paid: { label: 'مدفوع', icon: CheckCircle, color: 'bg-emerald-100 text-emerald-700' },
  pending: { label: 'معلق', icon: Clock, color: 'bg-amber-100 text-amber-700' },
  failed: { label: 'فاشل', icon: XCircle, color: 'bg-red-100 text-red-700' },
};

export default function AdminPaymentsPage() {
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [allPayments, setAllPayments] = useState<any[]>([]);
  const [viewReceipt, setViewReceipt] = useState<any>(null);

  useEffect(() => {
    const pending = JSON.parse(localStorage.getItem('pending_payments') || '[]');
    setAllPayments([...pending, ...mockPayments.map(p => ({ ...p, studentId: 'ST-' + Math.floor(Math.random() * 10000) }))]);
  }, []);

  const filtered = allPayments.filter((p: any) => {
    const matchSearch = p.studentName?.includes(search) || p.courseName?.includes(search) || p.studentId?.includes(search);
    const matchStatus = filterStatus === 'all' || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const total = filtered.reduce((a: number, p: any) => a + (p.status === 'paid' ? p.amount : 0), 0);

  const handleApprove = (id: string) => {
    setAllPayments(allPayments.map((p: any) => p.id === id ? { ...p, status: 'paid' } : p));
    showToast('تم قبول الدفع بنجاح!', 'success');
  };

  const handleReject = (id: string) => {
    setAllPayments(allPayments.map((p: any) => p.id === id ? { ...p, status: 'failed' } : p));
    showToast('تم رفض الدفع!', 'error');
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">إدارة المدفوعات</h1>
        <p className="text-slate-500">متابعة جميع عمليات الدفع على المنصة</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
          <p className="text-2xl font-bold text-emerald-600">{total} ج.م</p>
          <p className="text-xs text-slate-500 mt-1">إجمالي المدفوعات</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
          <p className="text-2xl font-bold text-amber-600">{allPayments.filter((p: any) => p.status === 'pending').length}</p>
          <p className="text-xs text-slate-500 mt-1">معلق</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
          <p className="text-2xl font-bold text-red-600">{allPayments.filter((p: any) => p.status === 'failed').length}</p>
          <p className="text-xs text-slate-500 mt-1">فاشل</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="بحث بالاسم أو رقم الطالب..."
            className="w-full pr-10 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none bg-white" />
        </div>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-blue-500 outline-none">
          <option value="all">جميع الحالات</option>
          <option value="paid">مدفوع</option>
          <option value="pending">معلق</option>
          <option value="failed">فاشل</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الطالب</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">رقم الطالب</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الكورس</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">المبلغ</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الإيصال</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الحالة</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((payment: any, i: number) => {
                const status = statusConfig[payment.status as keyof typeof statusConfig] || statusConfig.pending;
                return (
                  <motion.tr key={payment.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                    className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                          {payment.studentName?.charAt(0) || '?'}
                        </div>
                        <span className="font-medium text-slate-900 text-sm">{payment.studentName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-mono">{payment.studentId || '---'}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{payment.courseName}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">{payment.amount} ج.م</td>
                    <td className="px-6 py-4">
                      {payment.receiptImage ? (
                        <button onClick={() => setViewReceipt(payment)}
                          className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700">
                          <ImageIcon size={14} /> عرض الإيصال
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {payment.status === 'pending' && (
                          <>
                            <button onClick={() => handleApprove(payment.id)}
                              className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 text-xs font-medium hover:bg-emerald-100 transition-colors">
                              قبول
                            </button>
                            <button onClick={() => handleReject(payment.id)}
                              className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-medium hover:bg-red-100 transition-colors">
                              رفض
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Receipt Modal */}
      <AnimatePresence>
        {viewReceipt && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={() => setViewReceipt(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl p-4 max-w-lg w-full" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900">إيصال الدفع</h3>
                <button onClick={() => setViewReceipt(null)} className="p-2 rounded-lg hover:bg-slate-100"><X size={20} /></button>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 mb-4">
                <p className="text-sm"><span className="text-slate-500">الطالب:</span> <span className="font-medium">{viewReceipt.studentName}</span></p>
                <p className="text-sm"><span className="text-slate-500">رقم الطالب:</span> <span className="font-medium">{viewReceipt.studentId}</span></p>
                <p className="text-sm"><span className="text-slate-500">الكورس:</span> <span className="font-medium">{viewReceipt.courseName}</span></p>
                <p className="text-sm"><span className="text-slate-500">المبلغ:</span> <span className="font-medium">{viewReceipt.amount} ج.م</span></p>
              </div>
              {viewReceipt.receiptImage && (
                <img src={viewReceipt.receiptImage} alt="Receipt" className="w-full rounded-xl" />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
