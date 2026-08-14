import { Announcement } from '@/types';

export const announcements: Announcement[] = [
  {
    id: '1',
    title: 'إطلاق كورس كيمياء ثالثة ثانوي الجديد',
    content: 'يسرنا إعلان إطلاق كورس كيمياء ثالثة ثانوي الجديد مع شرح مفصل ومراجعة شاملة.',
    date: '2024-12-01',
    status: 'published'
  },
  {
    id: '2',
    title: 'تحديث منهج أولى ثانوي',
    content: 'تم تحديث محتوى كورس أولى ثانوي بإضافة دروس جديدة وتمارين إضافية.',
    date: '2024-11-15',
    status: 'published'
  },
  {
    id: '3',
    title: 'خصم 20% على جميع الكورسات',
    content: 'احصل على خصم 20% على جميع الكورسات لفترة محدودة.',
    date: '2024-12-10',
    status: 'published'
  },
  {
    id: '4',
    title: 'صيانة المنصة',
    content: 'سيتم إجراء صيانة دورية للمنصة يوم الجمعة الساعة 2 صباحاً.',
    date: '2024-12-20',
    status: 'draft'
  }
];
