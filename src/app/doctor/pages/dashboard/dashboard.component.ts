import { Component, OnInit, computed } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { ExamService } from '../../../shared/services/exam.service';
import { ToastService } from '../../../shared/services/toast.service';
import { LoadingService } from '../../../shared/services/loading.service';
import { Exam } from '../../../models/exam.model';
import { Result } from '../../../models/result.model';
import { ConfirmModalComponent } from '../../../shared/components/confirm-m/confirm-m';
import { EmptyStateComponent } from "../../../shared/components/empty-s/empty-s";

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [ConfirmModalComponent, EmptyStateComponent],
  templateUrl: './dashboard.component.html',
})
export class DoctorDashboardComponent implements OnInit {
  exams: Exam[] = [];
  allResults: Result[] = [];
  studentCount = 0;
  showDeleteModal = false;
  deleteTargetId = '';

  examCount = computed(() => this.exams.length);
  resultCount = computed(() => this.allResults.length);
  passedCount = computed(() => this.allResults.filter(r => r.passed).length);

  constructor(
    private auth: AuthService,
    private examService: ExamService,
    private toast: ToastService,
    private loading: LoadingService,
    private router: Router,
  ) {}

  async ngOnInit(): Promise<void> {
    this.loading.show();
    const doctorId = this.auth.currentUser()?.id;
    if (doctorId) {
      const [exams, results, students] = await Promise.all([
        this.examService.getExamsByDoctor(doctorId),
        this.examService.getAllResults(),
        this.examService.getStudents(),
      ]);
      this.exams = exams;
      this.allResults = results.filter(r => exams.some(e => e.id === r.examId));
      this.studentCount = students.length;
    }
    this.loading.hide();
  }

  goToCreate(): void {
    this.loading.show();
    setTimeout(() => { this.loading.hide(); this.router.navigate(['/doctor/create']); }, 400);
  }

  askDelete(id: string): void { this.deleteTargetId = id; this.showDeleteModal = true; }

  confirmDelete(): void {
    this.showDeleteModal = false;
    this.loading.show();
    this.examService.deleteExam(this.deleteTargetId).then(() => {
      const doctorId = this.auth.currentUser()?.id;
      if (doctorId) this.examService.getExamsByDoctor(doctorId).then(exams => { this.exams = exams; });
      this.loading.hide();
      this.toast.show('لقد تم حذف الامتحان', 'success');
    });
  }

  cancelDelete(): void { this.showDeleteModal = false; }

  getExamResults(examId: string): number { return this.allResults.filter(r => r.examId === examId).length; }
}