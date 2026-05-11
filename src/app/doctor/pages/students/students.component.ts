import { Component, OnInit } from '@angular/core';
import { Exam } from '../../../models/exam.model';
import { Result } from '../../../models/result.model';
import { User } from '../../../models/user.model';
import { AuthService } from '../../../auth/services/auth.service';
import { ExamService } from '../../../shared/services/exam.service';
import { LoadingService } from '../../../shared/services/loading.service';
import { EmptyStateComponent } from '../../../shared/components/empty-s/empty-s';
import { NgClass } from "@angular/common";
import { CommonModule } from '@angular/common';


interface StudentRow {
  studentName: string;
  examName: string;
  score: number | null;
  total: number;
  passed: boolean | null;
  entered: boolean;
  submittedAt: number | null;
}

@Component({
  selector: 'app-doctor-students',
  standalone: true,
  imports: [EmptyStateComponent, NgClass , CommonModule],
  templateUrl: './students.component.html',
})
export class DoctorStudentsComponent implements OnInit {
  rows: StudentRow[] = [];

  constructor(
    private auth: AuthService,
    private examService: ExamService,
    private loading: LoadingService,
  ) {}

  async ngOnInit(): Promise<void> {
    this.loading.show();
    const doctorId = this.auth.currentUser()?.id;
    if (!doctorId) { this.loading.hide(); return; }

    const [myExams, students, results] = await Promise.all([
      this.examService.getExamsByDoctor(doctorId),
      this.examService.getStudents(),
      this.examService.getAllResults(),
    ]);

    const rows: StudentRow[] = [];
    students.forEach(s => {
      myExams.forEach(e => {
        const r = results.find(res => res.studentId === s.id && res.examId === e.id);
        rows.push({
          studentName: s.name, examName: e.name,
          score: r ? r.score : null, total: e.questions.length,
          passed: r ? r.passed : null, entered: !!r, submittedAt: r ? r.submittedAt : null,
        });
      });
    });
    this.rows = rows;
    this.loading.hide();
  }

  formatDate(ts: number | null): string {
    if (!ts) return '-';
    return new Date(ts).toLocaleDateString('ar-EG') + ' ' + new Date(ts).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  }
}