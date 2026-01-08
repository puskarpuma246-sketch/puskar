
import { Division, SubjectCalculation, ComputerMarks } from './types';

export const STANDARD_SUBJECT_NAMES = [
  'English',
  'Nepali',
  'Maths',
  'Science',
  'Social',
  'Health',
] as const;

export const DEFAULT_FULL_MARKS = 50;
export const DEFAULT_MAX_ATTENDANCE = 200;

/**
 * Standard Subject Calculation
 * Max GT is always 25.
 * MT (5), Te (20)
 */
export const calculateStandardSubject = (marks: number, fullMarks: number): SubjectCalculation => {
  const fm = fullMarks || DEFAULT_FULL_MARKS;
  const mt = (marks / fm) * 5;
  const te = (marks / fm) * 20;
  return {
    mt: Number(mt.toFixed(2)),
    te: Number(te.toFixed(2)),
    gt: Number((mt + te).toFixed(2)),
  };
};

/**
 * Computer Calculation
 * If Split:
 *   Theory (Max 12.5): MT = (Marks/TheoryFM)*2.5, Te = (Marks/TheoryFM)*10
 *   Practical (Max 12.5): MT = (Marks/PracFM)*2.5, Te = (Marks/PracFM)*10
 *   Total Max GT: 25
 */
export const calculateComputer = (
  isSplit: boolean, 
  theoryMarks: number, 
  practicalMarks: number, 
  standardMarks: number, 
  fullMarks: number,
  theoryFullMarks: number = 25,
  practicalFullMarks: number = 25
): SubjectCalculation => {
  if (isSplit) {
    const tFM = theoryFullMarks || 25;
    const pFM = practicalFullMarks || 25;

    const tMt = (theoryMarks / tFM) * 2.5;
    const tTe = (theoryMarks / tFM) * 10;
    
    const pMt = (practicalMarks / pFM) * 2.5;
    const pTe = (practicalMarks / pFM) * 10;
    
    return {
      mt: Number((tMt + pMt).toFixed(2)),
      te: Number((tTe + pTe).toFixed(2)),
      gt: Number((tMt + tTe + pMt + pTe).toFixed(2))
    };
  } else {
    return calculateStandardSubject(standardMarks, fullMarks);
  }
};

export const getDivision = (percentage: number): Division => {
  if (percentage >= 80) return Division.DISTINCTION;
  if (percentage >= 60) return Division.FIRST;
  if (percentage >= 50) return Division.SECOND;
  if (percentage >= 40) return Division.THIRD;
  return Division.FAIL;
};

// Total possible GT: (6 subjects * 25) + (Computer * 25) = 175
export const TOTAL_MAX_GT = 175;
