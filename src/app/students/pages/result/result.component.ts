import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Exam } from '../../../models/exam.model';
import { Result } from '../../../models/result.model';
import { AuthService } from '../../../auth/services/auth.service';
import { ExamService } from '../../../shared/services/exam.service';
import { LoadingService } from '../../../shared/services/loading.service';
import { NgClass } from "@angular/common";
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-exam-result',
  standalone: true,
  templateUrl: './result.component.html',
  imports: [NgClass , CommonModule],
})
export class ResultComponent implements OnInit {
  exam!: Exam;
  result!: Result;
  percentage = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private auth: AuthService,
    private examService: ExamService,
    private loading: LoadingService,
  ) {}

  async ngOnInit(): Promise<void> {
    const examId = this.route.snapshot.paramMap.get('id');
    if (!examId) { this.router.navigate(['/student']); return; }

    this.loading.show();
    const [exam, result] = await Promise.all([
      this.examService.getExamById(examId),
      this.examService.getStudentResult(examId, this.auth.currentUser()?.id || ''),
    ]);

    if (!exam || !result) { this.loading.hide(); this.router.navigate(['/student']); return; }

    this.exam = exam;
    this.result = result;
    this.percentage = Math.round((result.score / result.total) * 100);
    this.loading.hide();
  }
}