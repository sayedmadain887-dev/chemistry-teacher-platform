"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, HelpCircle } from 'lucide-react';

const faqs = [
  { q: 'كيف أشترك في الكورس؟', a: 'يمكنك الاشتراك في أي كورس من خلال الذهاب لصفحة الكورس والضغط على زر "اشترك الآن"، ثم إتمام عملية الدفع. بعد الدفع ستحصل على access فوري لجميع محتويات الكورس.' },
  { q: 'كيف أشاهد الدروس؟', a: 'بعد الاشتراك في الكورس، اذهب إلى لوحة التحكم الخاصة بك ثم "كورساتي" واختر الكورس الذي تريد مشاهدته. يمكنك مشاهدة الدروس من أي جهاز في أي وقت.' },
  { q: 'هل يوجد اختبارات؟', a: 'نعم، كل كورس يحتوي على اختبارات تفاعلية بعد كل وحدة لقياس مستوى فهمك. كما يوجد اختبارات شاملة في نهاية كل كورس.' },
  { q: 'هل يمكن مشاهدة الدروس من الهاتف؟', a: 'نعم، المنصة متجاوبة بالكامل مع جميع الأجهزة. يمكنك مشاهدة الدروس من الهاتف المحمول، التابلت، أو الكمبيوتر.' },
  { q: 'ماذا أفعل إذا نسيت كلمة المرور؟', a: 'يمكنك استعادة كلمة المرور من خلال الضغط على "نسيت كلمة المرور" في صفحة تسجيل الدخول. سيتم إرسال رمز تحقق إلى بريدك الإلكتروني لإعادة تعيين كلمة المرور.' },
  { q: 'هل يوجد شهادة بعد إتمام الكورس؟', a: 'نعم، يحصل كل طالب يكمل الكورس بنجاح على شهادة إتمام إلكترونية موقعة من الأستاذ.' },
  { q: 'هل يمكنني استرداد المبلغ؟', a: 'نعم، يمكنك طلب استرداد المبلغ خلال 7 أيام من تاريخ الاشتراك إذا لم تكن راضياً عن الكورس.' },
  { q: 'كيف أتواصل مع الأستاذ؟', a: 'يمكنك التواصل مع الأستاذ من خلال قسم "تواصل معنا" أو عبر واتساب مباشرة. كما يمكنك طرح استفساراتك في قسم التعليقات داخل كل درس.' },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">الأسئلة الشائعة</h1>
          <p className="text-slate-500">إليك إجابات على أكثر الأسئلة شيوعاً</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-right hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                    <HelpCircle size={16} className="text-blue-600" />
                  </div>
                  <span className="font-semibold text-slate-900">{faq.q}</span>
                </div>
                <ChevronLeft size={18} className={`text-slate-400 transition-transform shrink-0 ${openIndex === i ? '-rotate-90' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="px-6 pb-5 pr-16">
                      <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
