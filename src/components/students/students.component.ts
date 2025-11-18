import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { LedgerService } from '../../ledger.service';
import { Student } from '../../models';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule],
})
export class StudentsComponent {
  ledgerService = inject(LedgerService);
  fb = inject(FormBuilder);

  selectedStudentId = signal<number | null>(null);

  studentForm = this.fb.group({
    name: ['', Validators.required],
    parentPhone: ['', Validators.required],
    courseId: [null, Validators.required],
    status: ['Active', Validators.required],
  });

  paymentForm = this.fb.group({
      amountPaid: [null, [Validators.required, Validators.min(1)]],
      paymentDate: [this.getTodayDate(), Validators.required],
  });
  
  getTodayDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = ('0' + (today.getMonth() + 1)).slice(-2);
    const day = ('0' + today.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }

  addStudent() {
    if (this.studentForm.valid) {
      const formValue = this.studentForm.value;
      this.ledgerService.addStudent({
        name: formValue.name!,
        parentPhone: formValue.parentPhone!,
        courseId: Number(formValue.courseId!),
        status: formValue.status! as 'Active' | 'Dropped',
      });
      this.studentForm.reset({status: 'Active'});
    }
  }

  addPayment() {
    if (this.paymentForm.valid && this.selectedStudentId() !== null) {
      const formValue = this.paymentForm.value;
      this.ledgerService.addPayment(this.selectedStudentId()!, {
          amountPaid: formValue.amountPaid!,
          paymentDate: formValue.paymentDate!,
      });
      this.paymentForm.reset({ paymentDate: this.getTodayDate() });
      this.selectedStudentId.set(null);
    }
  }

  getTotalPaid(student: Student): number {
    return student.payments.reduce((sum, p) => sum + p.amountPaid, 0);
  }

  getCourseName(courseId: number): string {
    const course = this.ledgerService.getCourseById(courseId);
    return course ? course.name : 'Unknown Course';
  }
  
  selectStudentForPayment(studentId: number) {
      this.selectedStudentId.set(studentId);
      this.paymentForm.reset({ paymentDate: this.getTodayDate() });
  }
}