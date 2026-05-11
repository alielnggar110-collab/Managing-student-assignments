import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Exam, Question } from '../../models/exam.model';
import { Result } from '../../models/result.model';
import { User } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class ExamService {

  constructor(private api: ApiService) {}

  // ===== الامتحانات =====

  getAllExams(): Promise<Exam[]> {
    return new Promise((resolve) => {
      this.api.get<Exam>('exams').subscribe({ next: resolve, error: () => resolve([]) });
    });
  }

  getExamsByDoctor(doctorId: string): Promise<Exam[]> {
    return new Promise((resolve) => {
      this.api.getWithQuery<Exam>('exams', `doctorId=${doctorId}`).subscribe({
        next: resolve, error: () => resolve([]),
      });
    });
  }

  getExamById(id: string): Promise<Exam | undefined> {
    return new Promise((resolve) => {
      this.api.getOne<Exam>('exams', id).subscribe({
        next: (exam) => resolve(exam),
        error: () => resolve(undefined),
      });
    });
  }

  createExam(name: string, doctorId: string, doctorName: string, questions: Question[]): Promise<Exam> {
    return new Promise((resolve, reject) => {
      const exam: Exam = { name, doctorId, doctorName, questions, createdAt: Date.now() };
      this.api.post('exams', exam).subscribe({ next: resolve, error: reject });
    });
  }

  deleteExam(id: string): Promise<void> {
    // نمسح الامتحان + كل النتائج المتعلقة بيه
    return new Promise((resolve, reject) => {
      this.api.getWithQuery<Result>('results', `examId=${id}`).subscribe({
        next: (results) => {
          let deleted = 0;
          const total = results.length;
          if (total === 0) {
            this.api.delete('exams', id).subscribe({ next: () => resolve(), error: reject });
            return;
          }
          results.forEach(r => {
            this.api.delete('results', r.id!).subscribe({
              next: () => { deleted++; if (deleted === total) this.api.delete('exams', id).subscribe({ next: () => resolve(), error: reject }); },
              error: reject,
            });
          });
        },
        error: reject,
      });
    });
  }

  // ===== النتائج =====

  getAllResults(): Promise<Result[]> {
    return new Promise((resolve) => {
      this.api.get<Result>('results').subscribe({ next: resolve, error: () => resolve([]) });
    });
  }

  getResultsByExam(examId: string): Promise<Result[]> {
    return new Promise((resolve) => {
      this.api.getWithQuery<Result>('results', `examId=${examId}`).subscribe({
        next: resolve, error: () => resolve([]),
      });
    });
  }

  getStudentResult(examId: string, studentId: string): Promise<Result | undefined> {
    return new Promise((resolve) => {
      this.api.getWithQuery<Result>('results', `examId=${examId}&studentId=${studentId}`).subscribe({
        next: (results) => resolve(results[0]),
        error: () => resolve(undefined),
      });
    });
  }

  submitExam(examId: string, examName: string, studentId: string, studentName: string, answers: Record<number, number>, questions: Question[]): Promise<Result> {
    return new Promise((resolve, reject) => {
      let score = 0;
      questions.forEach((q, i) => { if (answers[i] === q.correctIndex) score++; });
      const passed = score >= Math.ceil(questions.length / 2);
      const result: Result = { examId, examName, studentId, studentName, score, total: questions.length, passed, submittedAt: Date.now() };
      this.api.post('results', result).subscribe({ next: resolve, error: reject });
    });
  }

  // ===== الطلاب =====

  getStudents(): Promise<User[]> {
    return new Promise((resolve) => {
      this.api.getWithQuery<User>('users', `role=student`).subscribe({
        next: resolve, error: () => resolve([]),
      });
    });
  }
}