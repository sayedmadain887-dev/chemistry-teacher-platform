"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Clock, Award, CheckCircle, Play, ChevronLeft } from 'lucide-react';
import { exams } from '@/data/exams';
import { useToast } from '@/components/shared/Toast';

export default function DashboardExamsPage() {
  const { showToast } = useToast();
  const [activeExam, setActiveExam] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleStartExam = (examId: string) => {
    setActiveExam(examId);
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  const handleSubmit = () => {
    const exam = exams.find(e => e.id === activeExam);
    if (!exam || !exam.questions) return;
    let correct = 0;
    exam.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) correct += q.marks;
    });
    setScore(correct);
    setSubmitted(true);
    showToast(`لقد حصلت على ${correct} نقطة!`, 'success');
  };

  const activeExamData = exams.find(e => e.id === activeExam);

  if (activeExamData && !submitted) {
    return (
      <div className="p-6 lg:p-8 max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-slate-900">{activeExamData.title}</h1>
              <p className="text-sm text-slate-500">{activeExamData.questions?.length || 0} سؤال | {activeExamData.duration} دقيقة</p>
            </div>
            <button onClick={() => setActiveExam(null)} className="text-sm text-slate-500 hover:text-slate-700">إلغاء</button>
          </div>
        </div>
        <div className="space-y-6">
          {activeExamData.questions?.map((q, qi) => (
            <div key={q.id} className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-start gap-3 mb-4">
                <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold shrink-0">{qi + 1}</span>
                <p className="font-medium text-slate-900">{q.text}</p>
              </div>
              <div className="space-y-2 pr-11">
                {q.options.map((opt, oi) => (
                  <button key={oi} onClick={() => setAnswers({...answers, [q.id]: oi})}
                    className={`w-full text-right px-4 py-3 rounded-xl border transition-colors ${
                      answers[q.id] === oi ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-200 hover:bg-slate-50'
                    }`}>
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button onClick={handleSubmit}
          className="w-full mt-6 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors">
          إنهاء الاختبار
        </button>
      </div>
    );
  }

  if (activeExamData && submitted) {
    return (
      <div className="p-6 lg:p-8 max-w-xl mx-auto text-center">
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-2xl border border-slate-200 p-8">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={40} className="text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">تم إنهاء الاختبار!</h2>
          <p className="text-slate-500 mb-6">لقد حصلت على {score} من {activeExamData.questions?.reduce((a, q) => a + q.marks, 0)} نقطة</p>
          <div className="text-5xl font-bold text-blue-600 mb-8">
            {Math.round((score / (activeExamData.questions?.reduce((a, q) => a + q.marks, 0) || 1)) * 100)}%
          </div>
          <button onClick={() => setActiveExam(null)}
            className="px-8 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors">
            العودة للاختبارات
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-1">الاختبارات</h1>
      <p className="text-slate-500 mb-8">اختبر معلوماتك وتابع تقدمك</p>

      <div className="grid md:grid-cols-2 gap-6">
        {exams.map((exam, i) => (
          <motion.div key={exam.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <FileText className="text-blue-600" size={24} />
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium">متاح</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{exam.title}</h3>
              <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                <span className="flex items-center gap-1"><FileText size={14} /> {exam.questionsCount} سؤال</span>
                <span className="flex items-center gap-1"><Clock size={14} /> {exam.duration} دقيقة</span>
              </div>
              <button onClick={() => handleStartExam(exam.id)}
                className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                <Play size={16} /> بدء الاختبار
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-bold text-slate-900 mb-4">الاختبارات السابقة</h2>
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          {[
            { title: 'اختبار الوحدة الأولى - أولى ثانوي', score: '18/20', date: '2024-12-01', status: 'ناجح' },
            { title: 'اختبار شهري - ثالثة إعدادي', score: '14/15', date: '2024-11-15', status: 'ناجح' },
          ].map((result, i) => (
            <div key={i} className="flex items-center justify-between px-6 py-4 border-b border-slate-100 last:border-0">
              <div>
                <h3 className="font-medium text-slate-900 text-sm">{result.title}</h3>
                <p className="text-xs text-slate-500">{result.date}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-emerald-600">{result.score}</span>
                <span className="block text-xs text-emerald-600">{result.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
