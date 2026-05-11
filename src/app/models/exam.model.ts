export interface Question {
  text: string;
  options: string[];
  correctIndex: number;
}

export interface Exam {
  id?: string;
  name: string;
  doctorId: string;
  doctorName: string;
  questions: Question[];
  createdAt: number;
}