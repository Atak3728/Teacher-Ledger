import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CoursesComponent } from './components/courses/courses.component';
import { StudentsComponent } from './components/students/students.component';
import { AdvancesComponent } from './components/advances/advances.component';
import { AttendanceComponent } from './components/attendance/attendance.component';
import { LedgerService } from './ledger.service';

type View = 'dashboard' | 'courses' | 'students' | 'advances' | 'attendance';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CoursesComponent,
    StudentsComponent,
    AdvancesComponent,
    AttendanceComponent,
  ],
})
export class AppComponent {
  activeView = signal<View>('dashboard');
  
  ledgerService = inject(LedgerService);

  setView(view: View) {
    this.activeView.set(view);
  }
}
