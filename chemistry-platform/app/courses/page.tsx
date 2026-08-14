"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, Filter, Clock, Play, Star, ChevronLeft, SlidersHorizontal } from 'lucide-react';
import { courses } from '@/data/courses';

const grades = [
  { value: 'all', label: 'الكل' },
  { value: 'first-prep', label: 'أولى إعدادي' },
  { value: 'second-prep', label: 'ثانية إعدادي' },
  { value: 'third-prep', label: 'ثالثة إعدادي' },
  { value: 'first-secondary', label: 'أولى ثانوي' },
  { value: 'second-secondary', label: 'ثانية ثانوي' },
  { value: 'third-secondary', label: 'ثالثة ثانوي' },
];

const sortOptions = [
  { value: 'newest', label: 'الأحدث' },
  { value: 'price-low', label: 'السعر: من الأقل' },
  { value: 'price-high', label: 'السعر: من الأعلى' },
  { value: 'popular', label: 'الأكثر شعبية' },
];

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  const filteredCourses = useMemo(() => {
    let result = [...courses];

    if (searchQuery) {
      result = result.filter(c => 
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedGrade !== 'all') {
      result = result.filter(c => c.grade === selectedGrade || c.grade === 'all' || c.grade === 'all-secondary');
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        result.sort((a, b) => (b.enrolled || 0) - (a.enrolled || 0));
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, selectedGrade, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">الكورسات</h1>
          <p className="text-slate-500">استكشف جميع الكورسات المتاحة واختر ما يناسبك</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="ابحث عن كورس..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10 pl-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-blue-500 outline-none"
              >
                {sortOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden px-4 py-3 rounded-xl border border-slate-200 bg-white flex items-center gap-2"
              >
                <SlidersHorizontal size={18} />
                فلتر
              </button>
            </div>
          </div>

          {/* Grade Filters */}
          <div className={`flex flex-wrap gap-2 ${showFilters ? 'block' : 'hidden md:flex'}`}>
            {grades.map(grade => (
              <button
                key={grade.value}
                onClick={() => setSelectedGrade(grade.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedGrade === grade.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {grade.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filteredCourses.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCourses.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/courses/${course.id}`}>
                  <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all h-full flex flex-col">
                    <div className="relative h-48 overflow-hidden">
                      <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-slate-700">
                        {course.gradeLabel}
                      </div>
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-medium">
                        {course.level}
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">{course.title}</h3>
                      <p className="text-sm text-slate-500 mb-4 line-clamp-2 flex-1">{course.description}</p>
                      <div className="flex items-center gap-3 text-xs text-slate-400 mb-4">
                        <span className="flex items-center gap-1"><Play size={14} /> {course.lessonsCount} درس</span>
                        <span className="flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-blue-600">{course.price} ج.م</span>
                          {course.originalPrice && (
                            <span className="text-sm text-slate-400 line-through">{course.originalPrice} ج.م</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-amber-500">
                          <Star size={14} fill="currentColor" />
                          <span className="text-sm font-medium">{course.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <Search size={32} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">لا توجد نتائج</h3>
            <p className="text-slate-500">جرب البحث بكلمات مختلفة أو تغيير الفلتر</p>
          </div>
        )}
      </div>
    </div>
  );
}
