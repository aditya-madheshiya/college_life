import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';

// Pages
import Home from './pages/Home';
import TheGang from './pages/TheGang';
import Memories from './pages/Memories'; // Isse import karna zaroori hai

function App() {
  const [loading, setLoading] = useState(true);

  // Easter Egg Logic (Secret Cheat Code: KAND)
  useEffect(() => {
    let secretCode = "kand";
    let input = "";

    const handleKeyDown = (e) => {
      input += e.key.toLowerCase();
      if (input.length > secretCode.length) {
        input = input.slice(1);
      }
      if (input === secretCode) {
        alert("💀 TOP SECRET UNLOCKED: HOD is looking for you! Run!");
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Router>
      <div className="cursor-none">
        {/* Custom Cursor hamesha dikhega */}
        <CustomCursor />
        
        {loading ? (
          /* Pehle Preloader chalega */
          <Preloader onComplete={() => setLoading(false)} />
        ) : (
          /* Loading ke baad main app dikhegi */
          <div className="animate-in fade-in duration-700">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/gang" element={<TheGang />} />
              {/* Memories route ab wapas add kar diya hai */}
              <Route path="/memories" element={<Memories />} />
            </Routes>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;