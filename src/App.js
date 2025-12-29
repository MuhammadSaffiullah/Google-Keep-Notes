import React, { useState } from 'react';
import { NotesProvider } from './context/NotesContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import NotesList from './components/NotesList';
import './App.css'; // Keep for basic reset if needed, but mostly relying on index.css

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <NotesProvider>
      <div className="app">
        <Header toggleSidebar={toggleSidebar} />
        <div className="app-body">
          <Sidebar isOpen={sidebarOpen} />
          <NotesList />
        </div>
      </div>
    </NotesProvider>
  );
}

export default App;
