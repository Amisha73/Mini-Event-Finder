import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import EventList from './components/EventList';
import EventDetail from './components/EventDetail';
import './App.css';
import CreateEvent from './components/CreateEvent';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        {/* Header / Navbar */}
        <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
            <Link
              to="/"
              className="text-2xl font-extrabold text-indigo-600 tracking-tight hover:text-indigo-700 transition"
            >
              Mini Event Finder
            </Link>

            <nav className="space-x-4 text-indigo-700 hidden sm:block">
              <Link
                to="/"
                className="hover:text-indigo-900 font-medium transition"
              >
                Home
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow container mx-auto px-4 sm:px-6 py-10">
          <Routes>
            <Route path="/" element={<EventList />} />
            <Route path="/event/:id" element={<EventDetail />} />
          </Routes>
          <div className="sm:self-end">
          <CreateEvent/>
        </div>
        </main>

        {/* Footer */}
        <footer className="mt-auto bg-white/60 backdrop-blur-md border-t border-gray-200 py-4 text-center text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} Mini Event Finder — Built with{' '}
            <span className="text-indigo-500 font-semibold">React</span> 💜
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
