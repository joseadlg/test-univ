export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'admin';
  studentId?: string;
  semester?: number;
  career?: string;
}

export interface Grade {
  id: string;
  studentId: string;
  subjectId: string;
  subjectName: string;
  grade: number;
  semester: number;
  year: number;
  credits: number;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  credits: number;
  semester: number;
  professor: string;
  schedule: string;
  classroom: string;
  capacity: number;
  enrolled: number;
}

export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  concept: string;
  dueDate: string;
  paymentDate?: string;
  status: 'pending' | 'paid' | 'overdue';
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: 'exam' | 'holiday' | 'enrollment' | 'event';
  description: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'payment' | 'grade' | 'announcement' | 'general';
  read: boolean;
  createdAt: string;
}