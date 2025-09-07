import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface TestCase {
  id: string;
  name: string;
  status: 'Accepted' | 'Wrong Answer' | 'Runtime Error' | 'Time Limit';
  input?: string;
  expectedOutput?: string;
  actualOutput?: string;
  error?: string;
  executionTime?: number;
}

export interface Problem {
  id: string;
  name: string;
  testCases: TestCase[];
  maxScore: number;
  score: number;
  status: 'Accepted' | 'Partial' | 'Wrong Answer' | 'Runtime Error' | 'Compile Error';
  compileStatus: 'Success' | 'Error';
  compileError?: string;
}

export interface Student {
  id: string;
  name: string;
  totalSubmissions: number;
  totalScore: number;
  maxScore: number;
  status: 'Pending' | 'Graded' | 'Error';
  problems: Problem[];
}

export interface ProblemConfig {
  id: string;
  name: string;
  folder: string;
  testCaseCount: number;
  timeLimit: number;
  memoryLimit: number;
  maxScore: number;
  evaluator: string;
}

export interface AppSettings {
  maxWorkers: number;
  defaultScore: number;
  defaultTimeLimit: number;
  defaultMemoryLimit: number;
  encoding: string;
  studentPath: string;
  problemPath: string;
}

interface GradingContextType {
  students: Student[];
  problems: ProblemConfig[];
  settings: AppSettings;
  gradingStatus: 'idle' | 'running' | 'completed';
  gradingProgress: number;
  gradingLogs: string[];
  updateStudent: (id: string, student: Partial<Student>) => void;
  updateProblem: (id: string, problem: Partial<ProblemConfig>) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  startGrading: () => void;
  stopGrading: () => void;
  regradeStudent: (studentId: string) => void;
}

const GradingContext = createContext<GradingContextType | undefined>(undefined);

// Mock data
const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Nguyễn Văn An',
    totalSubmissions: 5,
    totalScore: 85,
    maxScore: 100,
    status: 'Graded',
    problems: [
      {
        id: 'p1',
        name: 'Bài 1: Tổng hai số',
        maxScore: 20,
        score: 20,
        status: 'Accepted',
        compileStatus: 'Success',
        testCases: [
          { id: 't1', name: 'Test 1', status: 'Accepted' },
          { id: 't2', name: 'Test 2', status: 'Accepted' },
        ]
      },
      {
        id: 'p2',
        name: 'Bài 2: Sắp xếp mảng',
        maxScore: 30,
        score: 25,
        status: 'Partial',
        compileStatus: 'Success',
        testCases: [
          { id: 't1', name: 'Test 1', status: 'Accepted' },
          { id: 't2', name: 'Test 2', status: 'Wrong Answer', expectedOutput: '[1,2,3,4,5]', actualOutput: '[1,2,3,5,4]' },
          { id: 't3', name: 'Test 3', status: 'Accepted' },
        ]
      }
    ]
  },
  {
    id: '2',
    name: 'Trần Thị Bình',
    totalSubmissions: 4,
    totalScore: 90,
    maxScore: 100,
    status: 'Graded',
    problems: [
      {
        id: 'p1',
        name: 'Bài 1: Tổng hai số',
        maxScore: 20,
        score: 20,
        status: 'Accepted',
        compileStatus: 'Success',
        testCases: [
          { id: 't1', name: 'Test 1', status: 'Accepted' },
          { id: 't2', name: 'Test 2', status: 'Accepted' },
        ]
      },
      {
        id: 'p2',
        name: 'Bài 2: Sắp xếp mảng',
        maxScore: 30,
        score: 30,
        status: 'Accepted',
        compileStatus: 'Success',
        testCases: [
          { id: 't1', name: 'Test 1', status: 'Accepted' },
          { id: 't2', name: 'Test 2', status: 'Accepted' },
          { id: 't3', name: 'Test 3', status: 'Accepted' },
        ]
      }
    ]
  },
  {
    id: '3',
    name: 'Lê Văn Cường',
    totalSubmissions: 3,
    totalScore: 45,
    maxScore: 100,
    status: 'Error',
    problems: [
      {
        id: 'p1',
        name: 'Bài 1: Tổng hai số',
        maxScore: 20,
        score: 15,
        status: 'Runtime Error',
        compileStatus: 'Success',
        testCases: [
          { id: 't1', name: 'Test 1', status: 'Accepted' },
          { id: 't2', name: 'Test 2', status: 'Runtime Error', error: 'Division by zero' },
        ]
      },
      {
        id: 'p2',
        name: 'Bài 2: Sắp xếp mảng',
        maxScore: 30,
        score: 0,
        status: 'Compile Error',
        compileStatus: 'Error',
        compileError: 'Syntax error: missing semicolon at line 15',
        testCases: []
      }
    ]
  },
  {
    id: '4',
    name: 'Phạm Thị Dung',
    totalSubmissions: 2,
    totalScore: 0,
    maxScore: 100,
    status: 'Pending',
    problems: []
  }
];

const mockProblems: ProblemConfig[] = [
  {
    id: 'p1',
    name: 'Bài 1: Tổng hai số',
    folder: '/problems/sum',
    testCaseCount: 5,
    timeLimit: 1000,
    memoryLimit: 256,
    maxScore: 20,
    evaluator: 'exact_match'
  },
  {
    id: 'p2',
    name: 'Bài 2: Sắp xếp mảng',
    folder: '/problems/sort',
    testCaseCount: 10,
    timeLimit: 2000,
    memoryLimit: 512,
    maxScore: 30,
    evaluator: 'exact_match'
  },
  {
    id: 'p3',
    name: 'Bài 3: Tìm kiếm nhị phân',
    folder: '/problems/binary_search',
    testCaseCount: 15,
    timeLimit: 1500,
    memoryLimit: 256,
    maxScore: 25,
    evaluator: 'exact_match'
  }
];

const mockSettings: AppSettings = {
  maxWorkers: 4,
  defaultScore: 10,
  defaultTimeLimit: 1000,
  defaultMemoryLimit: 256,
  encoding: 'utf-8',
  studentPath: '/students',
  problemPath: '/problems'
};

export function GradingProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [problems, setProblems] = useState<ProblemConfig[]>(mockProblems);
  const [settings, setSettings] = useState<AppSettings>(mockSettings);
  const [gradingStatus, setGradingStatus] = useState<'idle' | 'running' | 'completed'>('idle');
  const [gradingProgress, setGradingProgress] = useState(0);
  const [gradingLogs, setGradingLogs] = useState<string[]>([]);

  const updateStudent = (id: string, updatedStudent: Partial<Student>) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...updatedStudent } : s));
  };

  const updateProblem = (id: string, updatedProblem: Partial<ProblemConfig>) => {
    setProblems(prev => prev.map(p => p.id === id ? { ...p, ...updatedProblem } : p));
  };

  const updateSettings = (updatedSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...updatedSettings }));
  };

  const startGrading = () => {
    setGradingStatus('running');
    setGradingProgress(0);
    setGradingLogs([]);

    // Simulate grading process
    const totalSteps = students.length * problems.length;
    let currentStep = 0;

    const gradingInterval = setInterval(() => {
      currentStep++;
      const studentIndex = Math.floor((currentStep - 1) / problems.length);
      const problemIndex = (currentStep - 1) % problems.length;
      
      if (studentIndex < students.length && problemIndex < problems.length) {
        const student = students[studentIndex];
        const problem = problems[problemIndex];
        
        // Simulate random results
        const results = ['Accepted', 'Wrong Answer', 'Runtime Error'];
        const result = results[Math.floor(Math.random() * results.length)];
        
        setGradingLogs(prev => [...prev, `${student.name} - ${problem.name}: ${result}`]);
      }

      setGradingProgress((currentStep / totalSteps) * 100);

      if (currentStep >= totalSteps) {
        clearInterval(gradingInterval);
        setGradingStatus('completed');
        setGradingLogs(prev => [...prev, 'Grading completed!']);
      }
    }, 500);
  };

  const stopGrading = () => {
    setGradingStatus('idle');
    setGradingProgress(0);
  };

  const regradeStudent = (studentId: string) => {
    setGradingLogs(prev => [...prev, `Regrading student ${studentId}...`]);
    // Simulate regrade
    setTimeout(() => {
      setGradingLogs(prev => [...prev, `Student ${studentId} regraded successfully`]);
    }, 1000);
  };

  return (
    <GradingContext.Provider value={{
      students,
      problems,
      settings,
      gradingStatus,
      gradingProgress,
      gradingLogs,
      updateStudent,
      updateProblem,
      updateSettings,
      startGrading,
      stopGrading,
      regradeStudent
    }}>
      {children}
    </GradingContext.Provider>
  );
}

export function useGrading() {
  const context = useContext(GradingContext);
  if (context === undefined) {
    throw new Error('useGrading must be used within a GradingProvider');
  }
  return context;
}