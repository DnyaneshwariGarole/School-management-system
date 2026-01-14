import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Books from './components/Books';
import IssueReturn from './components/IssueReturn';
import BorrowHistory from './components/BorrowHistory';
import FineManagement from './components/FineManagement';

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route for Dashboard */}
        <Route path="/" element={<Dashboard />} />

        {/* Other pages */}
        <Route path="/books" element={<Books />} />
        <Route path="/issues" element={<IssueReturn />} />
        <Route path="/history" element={<BorrowHistory />} />
        <Route path="/fines" element={<FineManagement />} />
      </Routes>
    </Router>
  );
}

export default App;
