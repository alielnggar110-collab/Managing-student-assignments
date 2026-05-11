import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { ExamService } from '../../../shared/services/exam.service';
import { ToastService } from '../../../shared/services/toast.service';
import { LoadingService } from '../../../shared/services/loading.service';
import { Question } from '../../../models/exam.model';
import { NgClass } from '@angular/common';
import { CommonModule } from '@angular/common';


interface TempQuestion {
  text: string;
  options: string[];
  correctIndex: number;
}

@Component({
  selector: 'app-create-exam',
  standalone: true,
  imports: [FormsModule, NgClass ,CommonModule ],
  templateUrl: './new-e.component.html',
})
export class CreateExamComponent {
  examName = '';
  questions = signal<TempQuestion[]>([{ text: '', options: ['', '', '', ''], correctIndex: 0 }]);
  letters = ['أ', 'ب', 'ج', 'د'];

  constructor(
    private auth: AuthService,
    private examService: ExamService,
    private toast: ToastService,
    private loading: LoadingService,
    private router: Router,
  ) {}

  addQuestion(): void {
    this.questions.update(qs => [...qs, { text: '', options: ['', '', '', ''], correctIndex: 0 }]);
  }

  removeQuestion(index: number): void {
    this.questions.update(qs => qs.length > 1 ? qs.filter((_, i) => i !== index) : qs);
  }

  setCorrect(qi: number, ci: number): void {
    this.questions.update(qs => qs.map((q, i) => i === qi ? { ...q, correctIndex: ci } : q));
  }

  save(): void {
    if (!this.examName.trim()) { this.toast.show('يرجى إدخال اسم الامتحان', 'error'); return; }
    const qs = this.questions();
    for (let i = 0; i < qs.length; i++) {
      if (!qs[i].text.trim()) { this.toast.show(`يرجى إدخال نص السؤال ${i + 1}`, 'error'); return; }
      for (let j = 0; j < 4; j++) {
        if (!qs[i].options[j].trim()) { this.toast.show(`يرجى إدخال الاختيار ${this.letters[j]} للسؤال ${i + 1}`, 'error'); return; }
      }
    }

    this.loading.show();
    const user = this.auth.currentUser()!;
    const finalQuestions: Question[] = qs.map(q => ({
      text: q.text.trim(), options: q.options.map(o => o.trim()), correctIndex: q.correctIndex,
    }));

    this.examService.createExam(this.examName.trim(), user.id!, user.name, finalQuestions).then(() => {
      this.loading.hide();
      this.toast.show('لقد تم إنشاء الامتحان بنجاح', 'success');
      this.router.navigate(['/doctor']);
    });
  }
}