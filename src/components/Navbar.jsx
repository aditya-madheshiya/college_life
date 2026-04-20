import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // Current page pata karne ke liye

  const menuItems = [
    { path: '/', label: 'HOME.exe', icon: '🏠', color: 'bg-yellow-400' },
    { path: '/memories', label: 'ARCHIVE.dat', icon: '📸', color: 'bg-blue-400' },
    { path: '/gang', label: 'MAFIA.sys', icon: '💀', color: 'bg-pink-400' },
  ];

  // Jab bhi page change ho, menu apne aap close ho jaye
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <div className="fixed top-8 right-8 z-[100] font-sans">
      
      {/* --- PRO PLUS TOGGLE BUTTON --- */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-50 w-20 h-20 group outline-none"
      >
        {/* Spinning Radar Ring */}
        <div className={`absolute inset-[-8px] rounded-full border-[3px] border-dashed border-black transition-all duration-1000 ${isOpen ? 'animate-[spin_4s_linear_infinite] border-red-500' : 'animate-[spin_8s_linear_infinite_reverse]'}`}></div>
        
        {/* Main Button Body */}
        <div className={`w-full h-full rounded-full border-[4px] border-black flex items-center justify-center font-black text-xl transition-all duration-500 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group-active:shadow-none group-active:translate-x-2 group-active:translate-y-2 ${isOpen ? 'bg-[#0f172a] text-[#00ff00] rotate-180' : 'bg-white text-black'}`}>
          
          {/* Status Blinker */}
          <div className={`absolute top-2 right-2 w-3 h-3 rounded-full border-2 border-black ${isOpen ? 'bg-red-500' : 'bg-green-500 animate-pulse'}`}></div>
          
          <span className="tracking-tighter">
            {isOpen ? 'SYS' : 'NAV'}
          </span>
        </div>
      </button>

      {/* --- PRO PLUS POP-OUT MENU --- */}
      <div className="absolute top-0 right-0">
        
        {/* Menu Header (Only visible when open) */}
        <div 
          className={`absolute right-24 top-4 bg-black text-[#00ff00] font-mono text-xs px-3 py-1 font-bold border-2 border-black shadow-[4px_4px_0px_0px_#ef4444] transition-all duration-300 ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10 pointer-events-none'}`}
        >
          &gt; Select_Module_
        </div>

        {menuItems.map((item, i) => {
          // Check agar user isi page par hai
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={i}
              to={item.path}
              className={`absolute top-0 right-0 w-56 p-4 border-[4px] border-black font-black uppercase tracking-tighter transition-all duration-500 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 group overflow-hidden ${
                isActive ? 'bg-black text-white' : item.color + ' text-black'
              } ${
                isOpen 
                  ? `opacity-100 translate-y-[${(i + 1) * 110}px] rotate-[${i * 3 - 3}deg]` 
                  : 'opacity-0 translate-y-0 pointer-events-none scale-50'
              }`}
              style={{ 
                transform: isOpen ? `translateY(${(i + 1) * 105}px) rotate(${i * 3 - 3}deg)` : 'translateY(0) rotate(0deg) scale(0.5)',
                transitionDelay: `${i * 100}ms`
              }}
            >
              {/* Caution Tape / Washi Tape Corner */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-white/40 border-l border-b border-black/20 rotate-45 backdrop-blur-sm z-10"></div>
              
              {/* Item Content */}
              <div className="relative z-20 flex items-center justify-between">
                <span className="flex items-center gap-3 text-lg">
                  <span className="text-2xl drop-shadow-md">{item.icon}</span> 
                  {item.label}
                </span>
                
                {/* Active Indicator Blinker */}
                {isActive && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse border border-white"></span>}
              </div>

              {/* Mini Barcode */}
              <div className={`mt-3 font-barcode text-3xl opacity-40 select-none ${isActive ? 'text-white' : 'text-black'}`}>
                || ||| | ||| ||
              </div>
              
              {/* Hover Scanline Effect */}
              <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.1)_50%)] [background-size:100%_4px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Link>
          );
        })}
      </div>

      {/* --- PRO PLUS OVERLAY --- */}
      {/* Jab menu open hoga, tab peeche ka sab kuch dark + blur ho jayega aur ek scanline effect aayega */}
      <div 
        className={`fixed inset-0 -z-10 transition-all duration-500 cursor-pointer ${
          isOpen 
            ? 'bg-slate-900/60 backdrop-blur-sm opacity-100' 
            : 'bg-transparent backdrop-blur-none opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      >
         {/* CRT Overlay noise */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:100%_3px] pointer-events-none"></div>
      </div>

    </div>
  );
};

export default Navbar;