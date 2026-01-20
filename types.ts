
export interface Book {
  id?: number;
  title: string;
  author: string;
  available: boolean;
}

export interface User {
  id?: number;
  name: string;
  email: string;
}

export enum LoanStatus {
  ONGOING = 'EN_COURS',
  COMPLETED = 'TERMINE'
}

export interface Loan {
  id?: number;
  loanDate?: string;
  returnDate?: string | null
  book : {id : number}
  user : {id : number}
  status?: LoanStatus;
}

export interface ApiError {
  code: string;
  message: string;
  details?: any;
}

export type EntityType = 'books' | 'users' | 'loans';
