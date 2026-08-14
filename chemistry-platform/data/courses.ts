import { Course } from '@/types';

export const courses: Course[] = [
  {
    id: '1',
    title: 'كيمياء أولى ثانوي - الفصل الدراسي الأول',
    description: 'شرح مفصل لمنهج الكيمياء للصف الأول الثانوي مع حل مسائل وتدريبات ومراجعة شاملة قبل الامتحانات.',
    grade: 'first-secondary',
    gradeLabel: 'أولى ثانوي',
    price: 299,
    originalPrice: 399,
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80',
    instructor: 'أ. د. أحمد محمود',
    lessonsCount: 24,
    duration: '18 ساعة',
    level: 'مبتدئ',
    status: 'published',
    category: 'ثانوي',
    enrolled: 156,
    rating: 4.8,
    modules: [
      {
        id: 'm1',
        title: 'الوحدة الأولى: البنية الذرية',
        lessons: [
          { id: 'l1', title: 'مقدمة في الكيمياء', duration: '15:00', type: 'video', status: 'completed', description: 'مقدمة شاملة عن علم الكيمياء وأهميته' },
          { id: 'l2', title: 'الذرة ومكوناتها', duration: '22:30', type: 'video', status: 'completed', description: 'شرح تفصيلي للذرة والبروتونات والنيوترونات والإلكترونات' },
          { id: 'l3', title: 'الجدول الدوري', duration: '28:00', type: 'video', status: 'in-progress', description: 'شرح الجدول الدوري وتصنيف العناصر' },
          { id: 'l4', title: 'الروابط الكيميائية', duration: '25:00', type: 'video', status: 'locked', description: 'أنواع الروابط الكيميائية وخصائصها' },
        ]
      },
      {
        id: 'm2',
        title: 'الوحدة الثانية: الحسابات الكيميائية',
        lessons: [
          { id: 'l5', title: 'الوزن الجزيئي والمول', duration: '20:00', type: 'video', status: 'locked', description: 'حساب الوزن الجزيئي والمول والكتلة المكافئة' },
          { id: 'l6', title: 'معادلات كيميائية متوازنة', duration: '18:30', type: 'video', status: 'locked', description: 'كيفية موازنة المعادلات الكيميائية' },
          { id: 'l7', title: 'حل مسائل الوحدة', duration: '35:00', type: 'video', status: 'locked', description: 'حل مسائل متنوعة على الحسابات الكيميائية' },
        ]
      },
      {
        id: 'm3',
        title: 'الوحدة الثالثة: الغازات',
        lessons: [
          { id: 'l8', title: 'قوانين الغازات', duration: '30:00', type: 'video', status: 'locked', description: 'قوانون بويل وشارل وقانون الغازات العام' },
          { id: 'l9', title: 'المحاليل والغازات', duration: '24:00', type: 'video', status: 'locked', description: 'ذوبان الغازات في السوائل' },
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'كيمياء ثانية ثانوي - الفصل الدراسي الأول',
    description: 'منهج الكيمياء للصف الثاني الثانوي مع تركيز على التفاعلات الكيميائية والاتزان.',
    grade: 'second-secondary',
    gradeLabel: 'ثانية ثانوي',
    price: 349,
    originalPrice: 449,
    image: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=800&q=80',
    instructor: 'أ. د. أحمد محمود',
    lessonsCount: 28,
    duration: '22 ساعة',
    level: 'متوسط',
    status: 'published',
    category: 'ثانوي',
    enrolled: 132,
    rating: 4.9,
    modules: [
      {
        id: 'm1',
        title: 'الوحدة الأولى: التفاعلات الكيميائية',
        lessons: [
          { id: 'l1', title: 'أنواع التفاعلات', duration: '20:00', type: 'video', status: 'completed', description: 'التفاعلات التحليلية والتكوينية والاحلال' },
          { id: 'l2', title: 'سرعة التفاعل', duration: '25:00', type: 'video', status: 'in-progress', description: 'عوامل affecting سرعة التفاعل' },
          { id: 'l3', title: 'الطاقة في التفاعلات', duration: '22:00', type: 'video', status: 'locked', description: 'التفاعلات الماصة والطاردة للحرارة' },
        ]
      },
      {
        id: 'm2',
        title: 'الوحدة الثانية: الاتزان الكيميائي',
        lessons: [
          { id: 'l4', title: 'مفهوم الاتزان', duration: '28:00', type: 'video', status: 'locked', description: 'الاتزان الديناميكي وثابت الاتزان' },
          { id: 'l5', title: 'عوامل الاتزان', duration: '30:00', type: 'video', status: 'locked', description: 'مبدأ لي شاتلييه' },
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'كيمياء ثالثة ثانوي - مراجعة نهائية',
    description: 'مراجعة شاملة لمنهج الكيمياء للصف الثالث الثانوي استعداداً للامتحان النهائي.',
    grade: 'third-secondary',
    gradeLabel: 'ثالثة ثانوي',
    price: 399,
    originalPrice: 499,
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&q=80',
    instructor: 'أ. د. أحمد محمود',
    lessonsCount: 32,
    duration: '26 ساعة',
    level: 'متقدم',
    status: 'published',
    category: 'ثانوي',
    enrolled: 198,
    rating: 4.9,
    modules: [
      {
        id: 'm1',
        title: 'الوحدة الأولى: الكيمياء العضوية',
        lessons: [
          { id: 'l1', title: 'مقدمة في الكيمياء العضوية', duration: '25:00', type: 'video', status: 'completed', description: 'خصائص المركبات العضوية' },
          { id: 'l2', title: 'الهيدروكربونات', duration: '30:00', type: 'video', status: 'in-progress', description: 'الالكانات والالكينات والالكاينات' },
          { id: 'l3', title: 'المجموعات الوظيفية', duration: '28:00', type: 'video', status: 'locked', description: 'الكحولات والألدهيدات والكيتونات' },
        ]
      },
      {
        id: 'm2',
        title: 'الوحدة الثانية: الكيمياء غير العضوية',
        lessons: [
          { id: 'l4', title: 'العناصر الانتقالية', duration: '32:00', type: 'video', status: 'locked', description: 'خصائص العناصر الانتقالية' },
          { id: 'l5', title: 'التنسيق الكيميائي', duration: '28:00', type: 'video', status: 'locked', description: 'معقدات التنسيق' },
        ]
      }
    ]
  },
  {
    id: '4',
    title: 'كيمياء ثالثة إعدادي - الفصل الأول',
    description: 'شرح مبسط وممتع لمنهج الكيمياء للصف الثالث الإعدادي مع تجارب عملية وشرح مرئي.',
    grade: 'third-prep',
    gradeLabel: 'ثالثة إعدادي',
    price: 199,
    originalPrice: 249,
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80',
    instructor: 'أ. د. أحمد محمود',
    lessonsCount: 18,
    duration: '14 ساعة',
    level: 'مبتدئ',
    status: 'published',
    category: 'إعدادي',
    enrolled: 245,
    rating: 4.7,
    modules: [
      {
        id: 'm1',
        title: 'الوحدة الأولى: المواد حولنا',
        lessons: [
          { id: 'l1', title: 'حالات المادة', duration: '18:00', type: 'video', status: 'completed', description: 'الصلب والسائل والغاز' },
          { id: 'l2', title: 'التحولات الفيزيائية', duration: '15:00', type: 'video', status: 'completed', description: 'الانصهار والتبخر والتكثف' },
          { id: 'l3', title: 'التحولات الكيميائية', duration: '20:00', type: 'video', status: 'in-progress', description: 'التفاعلات الكيميائية البسيطة' },
        ]
      }
    ]
  },
  {
    id: '5',
    title: 'مراجعة ليلة الامتحان - كيمياء ثانوي',
    description: 'مراجعة سريعة ومركزة لأهم النقاط قبل الامتحان بأسئلة متوقعة ونماذج إجابات.',
    grade: 'all-secondary',
    gradeLabel: 'جميع صفوف الثانوي',
    price: 149,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
    instructor: 'أ. د. أحمد محمود',
    lessonsCount: 10,
    duration: '8 ساعات',
    level: 'مراجعة',
    status: 'published',
    category: 'مراجعة',
    enrolled: 312,
    rating: 4.8,
    modules: [
      {
        id: 'm1',
        title: 'مراجعة شاملة',
        lessons: [
          { id: 'l1', title: 'أهم القوانين', duration: '45:00', type: 'video', status: 'completed', description: 'مراجعة أهم القوانين الكيميائية' },
          { id: 'l2', title: 'أسئلة متوقعة', duration: '50:00', type: 'video', status: 'in-progress', description: 'حل نماذج امتحانات سابقة' },
        ]
      }
    ]
  },
  {
    id: '6',
    title: 'أساسيات الكيمياء - من الصفر',
    description: 'كورس مخصص للطلاب الجدد في الكيمياء يبدأ من الأساسيات حتى الاحتراف.',
    grade: 'all',
    gradeLabel: 'جميع المراحل',
    price: 249,
    originalPrice: 299,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80',
    instructor: 'أ. د. أحمد محمود',
    lessonsCount: 20,
    duration: '16 ساعة',
    level: 'مبتدئ',
    status: 'published',
    category: 'أساسيات',
    enrolled: 189,
    rating: 4.6,
    modules: [
      {
        id: 'm1',
        title: 'المفاهيم الأساسية',
        lessons: [
          { id: 'l1', title: 'ما هي الكيمياء؟', duration: '15:00', type: 'video', status: 'completed', description: 'تعريف الكيمياء وفروعها' },
          { id: 'l2', title: 'العناصر والمركبات', duration: '20:00', type: 'video', status: 'in-progress', description: 'الفرق بين العناصر والمركبات' },
        ]
      }
    ]
  },
  {
    id: '7',
    title: 'حل مسائل الكيمياء - ورشة تدريبية',
    description: 'ورشة عملية لحل مسائل الكيمياء المختلفة بأساليب سهلة ومبسطة.',
    grade: 'all-secondary',
    gradeLabel: 'جميع صفوف الثانوي',
    price: 179,
    originalPrice: 229,
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80',
    instructor: 'أ. د. أحمد محمود',
    lessonsCount: 15,
    duration: '12 ساعة',
    level: 'متوسط',
    status: 'published',
    category: 'مسائل',
    enrolled: 167,
    rating: 4.7,
    modules: [
      {
        id: 'm1',
        title: 'مسائل الحسابات',
        lessons: [
          { id: 'l1', title: 'مسائل المول', duration: '25:00', type: 'video', status: 'completed', description: 'حل مسائل على المول والوزن الجزيئي' },
          { id: 'l2', title: 'مسائل التركيز', duration: '30:00', type: 'video', status: 'in-progress', description: 'حل مسائل على تركيز المحاليل' },
        ]
      }
    ]
  },
  {
    id: '8',
    title: 'كيمياء أولى إعدادي',
    description: 'شرح مبسط وممتع لمنهج الكيمياء للصف الأول الإعدادي.',
    grade: 'first-prep',
    gradeLabel: 'أولى إعدادي',
    price: 149,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&q=80',
    instructor: 'أ. د. أحمد محمود',
    lessonsCount: 16,
    duration: '12 ساعة',
    level: 'مبتدئ',
    status: 'published',
    category: 'إعدادي',
    enrolled: 278,
    rating: 4.5,
    modules: [
      {
        id: 'm1',
        title: 'مقدمة في علم الكيمياء',
        lessons: [
          { id: 'l1', title: 'علم الكيمياء وفروعه', duration: '15:00', type: 'video', status: 'completed', description: 'تعريف الكيمياء وأهميتها في حياتنا' },
          { id: 'l2', title: 'المختبر وأدواته', duration: '18:00', type: 'video', status: 'in-progress', description: 'أدوات المختبر واستخداماتها' },
        ]
      }
    ]
  }
];

export const getCourseById = (id: string): Course | undefined => {
  return courses.find(course => course.id === id);
};

export const getCoursesByGrade = (grade: string): Course[] => {
  return courses.filter(course => course.grade === grade || course.grade === 'all' || course.grade === 'all-secondary');
};
