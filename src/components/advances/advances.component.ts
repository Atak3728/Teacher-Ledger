import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { LedgerService } from '../../ledger.service';

@Component({
  selector: 'app-advances',
  templateUrl: './advances.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule],
})
export class AdvancesComponent {
  ledgerService = inject(LedgerService);
  fb = inject(FormBuilder);

  advanceForm = this.fb.group({
    amount: [null, [Validators.required, Validators.min(1)]],
    dateReceived: [this.getTodayDate(), Validators.required],
  });

  getTodayDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = ('0' + (today.getMonth() + 1)).slice(-2);
    const day = ('0' + today.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }

  addAdvance() {
    if (this.advanceForm.valid) {
      const formValue = this.advanceForm.value;
      this.ledgerService.addAdvance({
        amount: formValue.amount!,
        dateReceived: formValue.dateReceived!,
      });
      this.advanceForm.reset({ dateReceived: this.getTodayDate() });
    }
  }
}