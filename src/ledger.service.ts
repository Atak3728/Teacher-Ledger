
import { Injectable, signal, computed, WritableSignal, Signal } from '@angular/core';
import { Course, Student, Advance, Payment } from './models';

@Injectable({
  providedIn: 'root',
})
export class LedgerService {
  // Writable Signals for Core Data
  courses: WritableSignal<Course[]> = signal<Course[]>([
    { id: 1, name: 'Advanced Mathematics', fee: 150, duration: '3 months' },
    { id: 2, name: 'Physics Fundamentals', fee: 120, duration: '2 months' },
    { id: 3, name: 'Introduction to Programming', fee: 200, duration: '4 months' },
  ]);
  students: WritableSignal<Student[]> = signal<Student[]>([
    {
      id: 1,
      name: 'Alice Johnson',
      parentPhone: '123-456-7890',
      courseId: 1,
      status: 'Active',
      payments: [{ paymentDate: '2024-01-15', amountPaid: 150 }],
    },
    {
      id: 2,
      name: 'Bob Williams',
      parentPhone: '234-567-8901',
      courseId: 2,
      status: 'Active',
      payments: [{ paymentDate: '2024-02-10', amountPaid: 60 }],
    },
     {
      id: 3,
      name: 'Charlie Brown',
      parentPhone: '345-678-9012',
      courseId: 3,
      status: 'Dropped',
      payments: [{ paymentDate: '2024-02-20', amountPaid: 50 }],
    },
  ]);
  advances: WritableSignal<Advance[]> = signal<Advance[]>([
    { id: 1, dateReceived: '2024-01-05', amount: 25 },
    { id: 2, dateReceived: '2024-02-05', amount: 25 },
  ]);

  // Computed Signals for Financial Calculations
  totalCollected: Signal<number> = computed(() => {
    return this.students().reduce((total, student) => {
      const studentTotal = student.payments.reduce((sum, p) => sum + p.amountPaid, 0);
      return total + studentTotal;
    }, 0);
  });

  totalAdvances: Signal<number> = computed(() => {
    return this.advances().reduce((total, advance) => total + advance.amount, 0);
  });

  netIncome: Signal<number> = computed(() => {
    const courses = this.courses();
    return this.students().reduce((totalEarnings, student) => {
      const course = courses.find(c => c.id === student.courseId);
      if (!course) return totalEarnings;
      
      const totalPaid = student.payments.reduce((sum, p) => sum + p.amountPaid, 0);
      
      if (totalPaid >= course.fee) {
        return totalEarnings + 50; // Teacher earns $50 per fully paid student
      }
      return totalEarnings;
    }, 0);
  });

  balance: Signal<number> = computed(() => {
    return this.totalAdvances() - this.netIncome();
  });

  // Methods to Modify State
  addCourse(course: Omit<Course, 'id'>) {
    this.courses.update(courses => {
      const newId = courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1;
      return [...courses, { ...course, id: newId }];
    });
  }

  addStudent(student: Omit<Student, 'id' | 'payments'>) {
    this.students.update(students => {
      const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
      return [...students, { ...student, id: newId, payments: [] }];
    });
  }
  
  addPayment(studentId: number, payment: Payment) {
      this.students.update(students => {
          return students.map(student => {
              if (student.id === studentId) {
                  return {
                      ...student,
                      payments: [...student.payments, payment]
                  };
              }
              return student;
          });
      });
  }

  addAdvance(advance: Omit<Advance, 'id'>) {
    this.advances.update(advances => {
      const newId = advances.length > 0 ? Math.max(...advances.map(a => a.id)) + 1 : 1;
      return [...advances, { ...advance, id: newId }];
    });
  }

  getCourseById(id: number): Course | undefined {
    return this.courses().find(c => c.id === id);
  }
}
