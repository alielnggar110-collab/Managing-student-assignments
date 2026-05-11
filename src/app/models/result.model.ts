export interface Result {
  id?: string;
  examId: string;
  examName: string;
  studentId: string;
  studentName: string;
  score: number;
  total: number;
  passed: boolean;
  submittedAt: number;
}