import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Exam } from '../../../models/exam.model';
import { AuthService } from '../../../auth/services/auth.service';
import { ExamService } from '../../../shared/services/exam.service';
import { ToastService } from '../../../shared/services/toast.service';
import { LoadingService } from '../../../shared/services/loading.service';
import { NgClass } from "@angular/common";
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-take-exam',
  standalone: true,
  templateUrl: './take-exam.component.html',
  imports: [NgClass , CommonModule],
})
export class TakeExamComponent implements OnInit {
  exam!: Exam;
  answers = signal<Record<number, number>>({});
  letters = ['أ', 'ب', 'ج', 'د'];
  answeredCount = signal(0);
  progress = signal(0);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private auth: AuthService,
    private examService: ExamService,
    private toast: ToastService,
    private loading: LoadingService,
  ) {}

  async ngOnInit(): Promise<void> {
    const examId = this.route.snapshot.paramMap.get('id');
    if (!examId) { this.router.navigate(['/student']); return; }

    this.loading.show();
    const exam = await this.examService.getExamById(examId);
    if (!exam) { this.loading.hide(); this.router.navigate(['/student']); return; }

    const studentId = this.auth.currentUser()?.id;
    if (studentId) {
      const existing = await this.examService.getStudentResult(examId, studentId);
      if (existing) { this.loading.hide(); this.router.navigate(['/student/result', examId]); return; }
    }

    this.exam = exam;
    this.loading.hide();
  }

  selectAnswer(qi: number, oi: number): void {
    this.answers.update(a => ({ ...a, [qi]: oi }));
    const count = Object.keys(this.answers()).length;
    this.answeredCount.set(count);
    this.progress.set(Math.round((count / this.exam.questions.length) * 100));
  }

  submit(): void {
    if (this.answeredCount() < this.exam.questions.length) {
      this.toast.show(`لا يزال هناك ${this.exam.questions.length - this.answeredCount()} سؤال لم تُجب عليه`, 'warning');
      return;
    }
    this.loading.show();
    const user = this.auth.currentUser()!;
    this.examService.submitExam(this.exam.id!, this.exam.name, user.id!, user.name, this.answers(), this.exam.questions).then(() => {
      this.loading.hide();
      this.router.navigate(['/student/result', this.exam.id]);
    });
  }
}