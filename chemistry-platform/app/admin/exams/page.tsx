"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Eye, Pencil, Trash2, FileText, Clock, Users, X, CheckCircle, Circle, GripVertical } from 'lucide-react';
import { exams } from '@/data/exams';
import { useToast } from '@/components/shared/Toast';

export default function AdminExamsPage() {
  const { showToast } = useToast();
  const [showAddExam, setShowAddExam] = useState(false);
  const [showAddQuestions, setShowAddQuestions] = useState<any>(null);
  const [newExam, setNewExam] = useState({ title: '', course: '', grade: '', duration: '', questions: '' });
  const [newQuestion, setNewQuestion] = useState({
    text: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    marks: 1
  });
  const [questions, setQuestions] = useState<any[]>([]);

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    setShowAddExam(false);
    setShowAddQuestions({ ...newExam, id: Date.now().toString() });
    setNewExam({ title: '', course: '', grade: '', duration: '', questions: '' });
    setQuestions([]);
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    setQuestions([...questions, { ...newQuestion, id: Date.now().toString() }]);
    setNewQuestion({ text: '', options: ['', '', '', ''], correctAnswer: 0, marks: 1 });
    showToast('تم إضافة السؤال!', 'success');
  };

  const handleFinishExam = () => {
    setShowAddQuestions(null);
    setQuestions([]);
    showToast('تم إنشاء الاختبار بنجاح!', 'success');
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">إدارة الاختبارات</h1>
          <p className="text-slate-500">إدارة جميع الاختبارات على المنصة</p>
        </div>
        <button onClick={() => setShowAddExam(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Plus size={18} /> إضافة اختبار
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exams.map((exam, i) => (
          <motion.div key={exam.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center">
                <FileText className="text-violet-600" size={24} />
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                exam.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
              }`}>
                {exam.status === 'published' ? 'منشور' : 'مسودة'}
              </span>
            </div>
            <h3 className="font-bold text-slate-900 mb-2">{exam.title}</h3>
            <p className="text-sm text-slate-500 mb-4">{exam.courseName}</p>
            <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
              <span className="flex items-center gap-1"><FileText size={14} /> {exam.questionsCount} سؤال</span>
              <span className="flex items-center gap-1"><Clock size={14} /> {exam.duration} دقيقة</span>
              <span className="flex items-center gap-1"><Users size={14} /> {exam.attempts}</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex-1 py-2 rounded-lg bg-blue-50 text-blue-600 text-xs font-medium hover:bg-blue-100 transition-colors flex items-center justify-center gap-1">
                <Eye size={14} /> عرض
              </button>
              <button className="flex-1 py-2 rounded-lg bg-amber-50 text-amber-600 text-xs font-medium hover:bg-amber-100 transition-colors flex items-center justify-center gap-1">
                <Pencil size={14} /> تعديل
              </button>
              <button onClick={() => showToast('تم حذف الاختبار!', 'success')} className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Exam Modal */}
      <AnimatePresence>
        {showAddExam && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowAddExam(false)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
              <h2 className="text-lg font-bold text-slate-900 mb-6">إضافة اختبار جديد</h2>
              <form onSubmit={handleAddExam} className="space-y-4">
                <input placeholder="اسم الاختبار" value={newExam.title} onChange={e => setNewExam({...newExam, title: e.target.value})} required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
                <input placeholder="الكورس" value={newExam.course} onChange={e => setNewExam({...newExam, course: e.target.value})} required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
                <input placeholder="الصف" value={newExam.grade} onChange={e => setNewExam({...newExam, grade: e.target.value})} required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" placeholder="المدة (دقيقة)" value={newExam.duration} onChange={e => setNewExam({...newExam, duration: e.target.value})} required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
                  <input type="number" placeholder="عدد الأسئلة" value={newExam.questions} onChange={e => setNewExam({...newExam, questions: e.target.value})} required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none" />
                </div>
                <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors">
                  التالي: إضافة الأسئلة
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Questions Modal */}
      <AnimatePresence>
        {showAddQuestions && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowAddQuestions(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">إضافة أسئلة الاختبار</h2>
                  <p className="text-sm text-slate-500">{showAddQuestions.title} | {questions.length} سؤال</p>
                </div>
                <button onClick={() => setShowAddQuestions(null)} className="p-2 rounded-lg hover:bg-slate-100"><X size={20} /></button>
              </div>

              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {/* Existing Questions */}
                {questions.length > 0 && (
                  <div className="mb-6 space-y-3">
                    <h3 className="font-semibold text-slate-900">الأسئلة المضافة ({questions.length})</h3>
                    {questions.map((q, i) => (
                      <div key={q.id} className="bg-slate-50 rounded-xl p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold shrink-0">{i + 1}</span>
                            <div>
                              <p className="font-medium text-slate-900 text-sm">{q.text}</p>
                              <div className="mt-2 space-y-1">
                                {q.options.map((opt: string, oi: number) => (
                                  <div key={oi} className={`flex items-center gap-2 text-sm ${oi === q.correctAnswer ? 'text-emerald-600 font-medium' : 'text-slate-500'}`}>
                                    {oi === q.correctAnswer ? <CheckCircle size={14} /> : <Circle size={14} />}
                                    {opt}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          <button onClick={() => removeQuestion(i)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add New Question Form */}
                <form onSubmit={handleAddQuestion} className="border border-slate-200 rounded-xl p-4 space-y-4">
                  <h3 className="font-semibold text-slate-900">سؤال جديد</h3>
                  <textarea placeholder="نص السؤال" value={newQuestion.text} onChange={e => setNewQuestion({...newQuestion, text: e.target.value})} required rows={2}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none resize-none" />
                  <div className="grid grid-cols-2 gap-3">
                    {newQuestion.options.map((opt, i) => (
                      <div key={i} className="relative">
                        <input placeholder={`الاختيار ${i + 1}`} value={opt} onChange={e => {
                          const newOpts = [...newQuestion.options];
                          newOpts[i] = e.target.value;
                          setNewQuestion({...newQuestion, options: newOpts});
                        }} required
                          className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-all ${
                            i === newQuestion.correctAnswer ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 focus:border-blue-500'
                          }`} />
                        <button type="button" onClick={() => setNewQuestion({...newQuestion, correctAnswer: i})}
                          className={`absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                            i === newQuestion.correctAnswer ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                          }`}>
                          <CheckCircle size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <div>
                      <label className="text-xs text-slate-500">الدرجة</label>
                      <input type="number" value={newQuestion.marks} onChange={e => setNewQuestion({...newQuestion, marks: parseInt(e.target.value)})} min={1}
                        className="w-20 px-3 py-2 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm" />
                    </div>
                    <p className="text-xs text-slate-400">اضغط على الـ ✓ بجانب الاختيار الصحيح</p>
                  </div>
                  <button type="submit" className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                    <Plus size={16} /> إضافة السؤال
                  </button>
                </form>
              </div>

              <div className="p-6 border-t border-slate-200 flex gap-3">
                <button onClick={handleFinishExam}
                  className="flex-1 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors">
                  حفظ الاختبار ({questions.length} سؤال)
                </button>
                <button onClick={() => setShowAddQuestions(null)}
                  className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
                  إلغاء
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
