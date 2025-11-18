import { Component, ChangeDetectionStrategy, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LedgerService } from '../../ledger.service';
import { AttendanceRecord } from '../../models';

@Component({
  selector: 'app-attendance',
  templateUrl: './attendance.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule],
})
export class AttendanceComponent implements OnInit {
  ledgerService = inject(LedgerService);
  
  attendanceRecords = signal<AttendanceRecord>({});
  selectedDate = signal<string>(this.getTodayDate());

  activeStudents = computed(() => this.ledgerService.students().filter(s => s.status === 'Active'));

  totalClassesHeld = computed(() => Object.keys(this.attendanceRecords()).length);

  ngOnInit(): void {
    this.initializeAttendanceForDate(this.selectedDate());
  }

  getTodayDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = ('0' + (today.getMonth() + 1)).slice(-2);
    const day = ('0' + today.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }
  
  onDateChange(newDate: string) {
      this.selectedDate.set(newDate);
      this.initializeAttendanceForDate(newDate);
  }
  
  initializeAttendanceForDate(date: string) {
      this.attendanceRecords.update(records => {
          if (!records[date]) {
              const newDayRecord: { [studentId: number]: 'Present' | 'Absent' } = {};
              this.activeStudents().forEach(student => {
                  newDayRecord[student.id] = 'Absent';
              });
              return { ...records, [date]: newDayRecord };
          }
          return records;
      });
  }

  markAttendance(studentId: number, status: 'Present' | 'Absent') {
    this.attendanceRecords.update(records => {
      const date = this.selectedDate();
      if (records[date]) {
        records[date][studentId] = status;
      }
      return { ...records };
    });
  }

  getAttendanceCount(studentId: number): number {
    const records = this.attendanceRecords();
    let count = 0;
    for (const date in records) {
      if (records[date][studentId] === 'Present') {
        count++;
      }
    }
    return count;
  }
}