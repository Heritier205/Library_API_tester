
import React, { useState, useEffect } from 'react';
import { Loan, Book, User, LoanStatus } from '../types';
import { apiService } from '../services/apiService';

const LoanManager: React.FC = () => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [availableBooks, setAvailableBooks] = useState<Book[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [newLoan, setNewLoan] = useState({
    book: {id : 0},
    user: {id : 0},
    loanDate: new Date().toISOString().split('T')[0]
  });

  const [returnDates, setReturnDates] = useState<Record<number, string>>({});

  const fetchData = async () => {
    setLoading(true);
    try {
      const [loansData, booksData, usersData] = await Promise.all([
        apiService.getLoans(),
        apiService.getBooks('?disponible=true'),
        apiService.getUsers()
      ]);
      setLoans(Array.isArray(loansData) ? loansData : loansData.content || []);
      setAvailableBooks(Array.isArray(booksData) ? booksData : (booksData.content || []).filter((b: Book) => b.available));
      setUsers(Array.isArray(usersData) ? usersData : usersData.content || []);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to sync loan data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateLoan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLoan.book.id || !newLoan.user.id) return;
    try {
      await apiService.createLoan(newLoan);
      setNewLoan(prev => ({ ...prev, book: {...prev.book, id: 0} }));
      fetchData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleReturn = async (id: number) => {
    const date = returnDates[id] || new Date().toISOString().split('T')[0];
    try {
      await apiService.returnLoan(id, date);
      fetchData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-8">
      {error && (
        <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded text-orange-800 flex justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)}><i className="fas fa-times"></i></button>
        </div>
      )}

      {/* Checkout Form */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold mb-6 text-slate-800 flex items-center gap-2">
          <i className="fas fa-bookmark text-blue-500"></i>
          New Checkout Session
        </h3>
        <form onSubmit={handleCreateLoan} className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Select Book</label>
            <select
              className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white"
              value={newLoan.book.id}
              onChange={e => setNewLoan({ ...newLoan, book : {...newLoan.book, id: parseInt(e.target.value) }})}
              required
            >
              <option value="">-- Choose Book --</option>
              {availableBooks.map(b => (
                <option key={b.id} value={b.id}>{b.title} ({b.author})</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Select User</label>
            <select
              className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white"
              value={newLoan.user.id}
              onChange={e => setNewLoan({ ...newLoan, user : {...newLoan.user, id: parseInt(e.target.value) }})}
              required
            >
              <option value="">-- Choose Member --</option>
              {users.map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Date of Loan</label>
            <input
              type="date"
              className="w-full border border-slate-300 rounded-lg px-3 py-2"
              value={newLoan.loanDate}
              onChange={e => setNewLoan({ ...newLoan, loanDate: e.target.value })}
              required
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-slate-900 text-white font-bold py-2 rounded-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
            >
              <i className="fas fa-check-circle"></i>
              Process Loan
            </button>
          </div>
        </form>
      </section>

      {/* Activity Monitor */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
          <h3 className="font-bold text-slate-800">Circulation History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-500 text-[10px] uppercase font-bold border-b border-slate-100">
                <th className="px-6 py-4">Resource Info</th>
                <th className="px-6 py-4">Timeline</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loans.map(loan => (
                <tr key={loan.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-slate-800">Book ID: {loan.book.id}</div>
                    <div className="text-xs text-slate-500">Member ID: {loan.user.id}</div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <i className="far fa-calendar-alt text-xs"></i>
                      <span>{loan.loanDate}</span>
                      <i className="fas fa-arrow-right text-[10px] mx-1"></i>
                      <span className={loan.returnDate ? 'text-green-600' : 'text-slate-400 italic'}>
                        {loan.returnDate || 'Pending...'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded border ${
                      !loan.returnDate ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-slate-50 text-slate-500 border-slate-200'
                    }`}>
                      {!loan.returnDate ? 'In Circulation' : 'Completed'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {!loan.returnDate ? (
                      <div className="flex items-center justify-end gap-2">
                         <input 
                            type="date" 
                            className="text-xs border rounded p-1" 
                            value={returnDates[loan.id!] || ''}
                            onChange={(e) => setReturnDates({...returnDates, [loan.id!]: e.target.value})}
                          />
                        <button 
                          onClick={() => loan.id && handleReturn(loan.id)}
                          className="text-xs font-bold bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700"
                        >
                          Mark Return
                        </button>
                      </div>
                    ) : (
                      <span className="text-slate-400 text-xs">Closed</span>
                    )}
                  </td>
                </tr>
              ))}
              {loans.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-slate-400">No activity recorded yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default LoanManager;
