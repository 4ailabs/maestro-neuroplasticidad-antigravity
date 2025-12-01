import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { Chat } from './pages/Chat';
import { Topics } from './pages/Topics';
import { Exercises } from './pages/Exercises';
import { Conversations } from './pages/Conversations';
import { HowToUse } from './pages/HowToUse';
import { Settings } from './pages/Settings';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <BrowserRouter>
      <div className="app">
        <Header
          onMenuToggle={toggleSidebar}
          theme={theme}
          onThemeToggle={toggleTheme}
        />

        <Sidebar
          isOpen={sidebarOpen}
          onClose={closeSidebar}
        />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Chat />} />
            <Route path="/topics" element={<Topics />} />
            <Route path="/exercises" element={<Exercises />} />
            <Route path="/conversations" element={<Conversations />} />
            <Route path="/how-to-use" element={<HowToUse />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
