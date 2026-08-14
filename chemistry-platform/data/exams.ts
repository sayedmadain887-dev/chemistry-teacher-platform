import { Exam } from '@/types';

export const exams: Exam[] = [
  {
    id: '1',
    title: 'اختبار الوحدة الأولى - أولى ثانوي',
    courseId: '1',
    courseName: 'كيمياء أولى ثانوي',
    grade: 'أولى ثانوي',
    questionsCount: 20,
    duration: 45,
    attempts: 156,
    status: 'published',
    questions: [
      { id: 'q1', text: 'ما هو عدد البروتونات في ذرة الكربون؟', options: ['4', '6', '8', '12'], correctAnswer: 1, marks: 2 },
      { id: 'q2', text: 'أي من التالي يعتبر غاز نبيل؟', options: ['الأكسجين', 'النيتروجين', 'الهيليوم', 'الكلور'], correctAnswer: 2, marks: 2 },
      { id: 'q3', text: 'الرابطة التساهمية تتكون بين:', options: ['فلز وفلز', 'لافلز ولافلز', 'فلز ولافلز', 'أيون موجب وأيون سالب'], correctAnswer: 1, marks: 2 },
    ]
  },
  {
    id: '2',
    title: 'اختبار الاتزان الكيميائي - ثانية ثانوي',
    courseId: '2',
    courseName: 'كيمياء ثانية ثانوي',
    grade: 'ثانية ثانوي',
    questionsCount: 25,
    duration: 60,
    attempts: 132,
    status: 'published'
  },
  {
    id: '3',
    title: 'اختبار الكيمياء العضوية - ثالثة ثانوي',
    courseId: '3',
    courseName: 'كيمياء ثالثة ثانوي',
    grade: 'ثالثة ثانوي',
    questionsCount: 30,
    duration: 90,
    attempts: 198,
    status: 'published'
  },
  {
    id: '4',
    title: 'اختبار شهري - ثالثة إعدادي',
    courseId: '4',
    courseName: 'كيمياء ثالثة إعدادي',
    grade: 'ثالثة إعدادي',
    questionsCount: 15,
    duration: 30,
    attempts: 245,
    status: 'published'
  },
  {
    id: '5',
    title: 'اختبار تجريبي - مراجعة ليلة الامتحان',
    courseId: '5',
    courseName: 'مراجعة ليلة الامتحان',
    grade: 'جميع صفوف الثانوي',
    questionsCount: 50,
    duration: 120,
    attempts: 312,
    status: 'published'
  }
];
