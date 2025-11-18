
export interface Course {
  id: number;
  name: string;
  fee: number;
  duration: string; // e.g., "3 months"
}

export interface Student {
  id: number;
  name: string;
  parentPhone: string;
  courseId: number;
  status: 'Active' | 'Dropped';
  payments: Payment[];
}

export interface Payment {
  paymentDate: string;
  amountPaid: number;
}

export interface Advance {
  id: number;
  dateReceived: string;
  amount: number;
}

export interface AttendanceRecord {
  [date: string]: {
    [studentId: number]: 'Present' | 'Absent';
  };
}
