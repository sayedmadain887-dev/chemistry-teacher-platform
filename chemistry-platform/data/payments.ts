import { Payment } from '@/types';

export const payments: Payment[] = [
  { id: '1', studentName: 'أحمد محمد', courseName: 'كيمياء أولى ثانوي', amount: 299, method: 'فودافون كاش', status: 'paid', date: '2024-09-15' },
  { id: '2', studentName: 'محمد علي', courseName: 'كيمياء ثانية ثانوي', amount: 349, method: 'بطاقة ائتمان', status: 'paid', date: '2024-10-01' },
  { id: '3', studentName: 'يوسف أحمد', courseName: 'كيمياء ثالثة ثانوي', amount: 399, method: 'فودافون كاش', status: 'paid', date: '2024-08-20' },
  { id: '4', studentName: 'عمر محمود', courseName: 'كيمياء ثالثة إعدادي', amount: 199, method: 'انستا باي', status: 'pending', date: '2024-11-05' },
  { id: '5', studentName: 'سارة أحمد', courseName: 'كيمياء أولى ثانوي', amount: 299, method: 'بطاقة ائتمان', status: 'paid', date: '2024-09-10' },
  { id: '6', studentName: 'فاطمة علي', courseName: 'كيمياء ثانية ثانوي', amount: 349, method: 'فودافون كاش', status: 'failed', date: '2024-10-15' },
  { id: '7', studentName: 'خالد محمود', courseName: 'كيمياء ثالثة ثانوي', amount: 399, method: 'انستا باي', status: 'paid', date: '2024-07-20' },
  { id: '8', studentName: 'نور الدين', courseName: 'كيمياء أولى إعدادي', amount: 149, method: 'فودافون كاش', status: 'paid', date: '2024-11-20' },
];
