
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { LedgerService } from '../../ledger.service';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule],
})
export class CoursesComponent {
  ledgerService = inject(LedgerService);
  fb = inject(FormBuilder);

  courseForm = this.fb.group({
    name: ['', Validators.required],
    fee: [null, [Validators.required, Validators.min(1)]],
    duration: ['', Validators.required],
  });

  addCourse() {
    if (this.courseForm.valid) {
      const formValue = this.courseForm.value;
      this.ledgerService.addCourse({
        name: formValue.name!,
        fee: formValue.fee!,
        duration: formValue.duration!,
      });
      this.courseForm.reset();
    }
  }
}
