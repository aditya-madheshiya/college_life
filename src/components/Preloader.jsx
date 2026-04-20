import React, { useState, useEffect } from 'react';

const Preloader = ({ onComplete }) => {
  const [text, setText] = useState('');
  const lines = [
    "> Bypassing college firewall...",
    "> Fetching hidden scandals...",
    "> Loading Mafia profiles...",
    "> Access Granted. Welcome."
  ];

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      setText((prev) => prev + lines[currentLine] + '\n');
      currentLine++;
      
      if (currentLine === lines.length) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete(); // 1 second baad loading khatam
        }, 1000);
      }
    }, 800); // Har line 0.8s baad aayegi

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-black text-[#00ff00] font-mono p-10 flex flex-col justify-end pb-20">
      <div className="max-w-2xl">
        <div className="whitespace-pre-wrap text-xl md:text-3xl font-bold leading-relaxed shadow-[0_0_10px_#00ff00]">
          {text}
          <span className="animate-pulse">_</span>
        </div>
      </div>
      {/* Neo-brutalist loading bar */}
      <div className="absolute top-0 left-0 h-2 bg-red-600 transition-all duration-[3200ms] ease-linear" style={{ width: text.length > 0 ? '100%' : '0%' }}></div>
    </div>
  );
};

export default Preloader;