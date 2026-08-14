export interface Course {
  id: string;
  title: string;
  description: string;
  grade: string;
  gradeLabel: string;
  price: number;
  originalPrice?: number;
  image: string;
  instructor: string;
  lessonsCount: number;
  duration: string;
  level: string;
  status: 'published' | 'draft';
  category: string;
  modules: Module[];
  enrolled?: number;
  rating?: number;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'pdf' | 'quiz';
  status: 'completed' | 'in-progress' | 'locked';
  videoUrl?: string;
  description?: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  grade: string;
  avatar?: string;
  courses: string[];
  joinedAt: string;
  status: 'active' | 'inactive';
  progress?: number;
  completedLessons?: number;
}

export interface Exam {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  grade: string;
  questionsCount: number;
  duration: number;
  attempts: number;
  status: 'published' | 'draft';
  questions?: Question[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  marks: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  status: 'published' | 'draft';
}

export interface Payment {
  id: string;
  studentName: string;
  courseName: string;
  amount: number;
  method: string;
  status: 'paid' | 'pending' | 'failed';
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  grade: string;
  role: 'student' | 'admin';
  avatar?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'student' | 'payment' | 'exam' | 'message';
  date: string;
  read: boolean;
}
