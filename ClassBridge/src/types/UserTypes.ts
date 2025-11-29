export type UserRole = 'student' | 'teacher' | 'parent' | 'admin';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
  email?: string;
}

export interface Student extends User {
  grade: string;
  studentId: string;
  linkedParentId?: string;
}

export interface Teacher extends User {
  subjects: string[];
  contactInfo?: string;
}

export interface Parent extends User {
  linkedChildren: string[]; // Array of student IDs
}

export interface Admin extends User {
  permissions: string[];
}

export interface Class {
  id: string;
  subject: string;
  teacherId: string;
  students: string[];
  schedule: ClassSchedule;
  materials: Material[];
  assignments: Assignment[];
}

export interface ClassSchedule {
  day: string;
  period: string;
  startTime: string;
  endTime: string;
}

export interface Material {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'document' | 'link';
  url: string;
  uploadedAt: string;
  uploadedBy: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  attachments: Material[];
  status: 'assigned' | 'submitted' | 'graded';
  grade?: string;
}

export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  content: string;
  timestamp: string;
  read: boolean;
  type: 'announcement' | 'chat' | 'invitation';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  assignedBy: string;
  status: 'pending' | 'in-progress' | 'submitted' | 'graded';
  attachments?: Material[];
}

export interface Attendance {
  id: string;
  studentId: string;
  classId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
}

export interface Grade {
  id: string;
  studentId: string;
  classId: string;
  assignmentId: string;
  score: string;
  maxScore: string;
  date: string;
}