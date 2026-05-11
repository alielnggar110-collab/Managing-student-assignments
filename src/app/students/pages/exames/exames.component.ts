import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Exam } from '../../../models/exam.model';
import { Result } from '../../../models/result.model';
import { AuthService } from '../../../auth/services/auth.service';
import { ExamService } from '../../../shared/services/exam.service';
import { LoadingService } from '../../../shared/services/loading.service';
import { EmptyStateComponent } from '../../../shared/components/empty-s/empty-s';
import { NgClass } from "@angular/common";
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-student-exams',
  standalone: true,
  imports: [EmptyStateComponent, NgClass , CommonModule],
  templateUrl: './exames.component.html',
})
export class StudentExamsComponent implements OnInit {
  exams: Exam[] = [];
  myResults: Result[] = [];

  constructor(
    private auth: AuthService,
    private examService: ExamService,
    private loading: LoadingService,
    private router: Router,
  ) {}

  async ngOnInit(): Promise<void> {
    this.loading.show();
    const studentId = this.auth.currentUser()?.id;
    const [exams, allResults] = await Promise.all([
      this.examService.getAllExams(),
      this.examService.getAllResults(),
    ]);
    this.exams = exams;
    this.myResults = studentId ? allResults.filter(r => r.studentId === studentId) : [];
    this.loading.hide();
  }

  getResult(examId: string): Result | undefined {
    return this.myResults.find(r => r.examId === examId);
  }

  startExam(examId: string): void {
    this.loading.show();
    setTimeout(() => { this.loading.hide(); this.router.navigate(['/student/exam', examId]); }, 500);
  }
}