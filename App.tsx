
import React from 'react';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  return (
    <div className="antialiased selection:bg-blue-100 selection:text-blue-900">
      <Dashboard />
    </div>
  );
};

export default App;
