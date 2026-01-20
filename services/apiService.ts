
import { Book, User, Loan, ApiError } from '../types';

let BASE_URL = 'http://localhost:8080';

export const setApiBaseUrl = (url: string) => {
  BASE_URL = url.endsWith('/') ? url.slice(0, -1) : url;
};

const handleResponse = async (response: Response) => {
  const contentType = response.headers.get("content-type");
  const text = await response.text();
  
  // If response is empty, don't try to parse as JSON
  if (!text || text.trim().length === 0) {
    if (!response.ok) {
      throw { code: 'EMPTY_ERROR', message: `Server returned ${response.status} with no body` };
    }
    return null;
  }

  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    if (!response.ok) {
      throw { code: 'PARSE_ERROR', message: `Server error ${response.status}: ${text}` };
    }
    return text; // Return as plain text if it's not JSON but response was OK
  }

  if (!response.ok) {
    const error: ApiError = {
      code: data.code || 'API_ERROR',
      message: data.message || 'An unexpected error occurred',
      details: data.details
    };
    throw error;
  }

  return data;
};

export const apiService = {
  // Books
  getBooks: (params: string = '') => fetch(`${BASE_URL}/books${params}`).then(handleResponse),
  getBook: (id: number) => fetch(`${BASE_URL}/books/${id}`).then(handleResponse),
  createBook: (book: Book) => fetch(`${BASE_URL}/books`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book)
  }).then(handleResponse),
  updateBook: (id: number, book: Partial<Book>) => fetch(`${BASE_URL}/books/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book)
  }).then(handleResponse),
  deleteBook: (id: number) => fetch(`${BASE_URL}/books/${id}`, { method: 'DELETE' }).then(handleResponse),

  // Users
  getUsers: (params: string = '') => fetch(`${BASE_URL}/users${params}`).then(handleResponse),
  getUser: (id: number) => fetch(`${BASE_URL}/users/${id}`).then(handleResponse),
  createUser: (user: User) => fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  }).then(handleResponse),
  deleteUser: (id: number) => fetch(`${BASE_URL}/users/${id}`, { method: 'DELETE' }).then(handleResponse),

  // Loans
  getLoans: (params: string = '') => fetch(`${BASE_URL}/loans${params}`).then(handleResponse),
  getUserLoans: (userId: number, params: string = '') => fetch(`${BASE_URL}/users/${userId}/loans${params}`).then(handleResponse),
  createLoan: (loan: Loan) => fetch(`${BASE_URL}/loans`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(loan)
  }).then(handleResponse),
  returnLoan: (id: number, returnDate: string) => fetch(`${BASE_URL}/loans/${id}/return`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ return: returnDate })
  }).then(handleResponse),
};
