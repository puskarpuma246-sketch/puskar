
export enum Division {
  DISTINCTION = 'Distinction',
  FIRST = '1st Division',
  SECOND = '2nd Division',
  THIRD = '3rd Division',
  FAIL = 'Fail'
}

export interface StandardSubjectMarks {
  marks: number;
  fullMarks: number;
}

export interface ComputerMarks {
  theory: number;
  practical: number;
}

export interface SubjectCalculation {
  mt: number;
  te: number;
  gt: number;
}

export interface Student {
  id: string;
  rollNo: string;
  uid?: string;
  name: string;
  classSection: string;
  attendance?: number;
  maxAttendance?: number;
  isComputerSplit: boolean;
  subjectNames: Record<string, string>; // Stores custom names for subjects
  subjects: {
    english: number;
    nepali: number;
    maths: number;
    science: number;
    social: number;
    health: number;
    computer: ComputerMarks & { total?: number };
  };
  totalGt: number;
  percentage: number;
  division: Division;
  rank?: number;
}

export type ViewType = 'dashboard' | 'entry' | 'records' | 'rankings';
