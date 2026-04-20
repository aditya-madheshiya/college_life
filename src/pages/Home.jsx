import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    // FIX 1: overflow-hidden ki jagah overflow-x-hidden lagaya taki left/right scroll na ho
    <div className="min-h-screen bg-[#e5e5f7] bg-[radial-gradient(#444cf7_1px,transparent_1px)] [background-size:20px_20px] overflow-x-hidden selection:bg-black selection:text-[#00ff00] font-sans pb-20 w-full">
      
      {/* --- Main Hero Area --- */}
      <section className="relative pt-20 md:pt-24 pb-24 md:pb-40 flex flex-col items-center max-w-7xl mx-auto w-full px-4 sm:px-6">
        
        {/* Floating Stickers (Hidden on Mobile, block on md+) */}
        <div className="absolute top-10 left-[5%] md:left-[10%] rotate-[-15deg] bg-red-600 text-white px-6 py-2 font-black text-2xl border-4 border-black shadow-[6px_6px_0px_0px_black] hidden md:block z-30 animate-[bounce_4s_infinite]">
          <span className="text-3xl mr-2">📍</span> BUNKED! 🏃‍♂️
        </div>
        
        <div className="absolute top-40 right-[5%] md:right-[15%] rotate-[12deg] bg-yellow-400 text-black px-6 py-2 font-black text-2xl border-4 border-black shadow-[6px_6px_0px_0px_black] hidden md:block z-30 animate-[pulse_3s_infinite]">
          Canteen Chai ☕
        </div>
        
        {/* Exam Stress Terminal (Hidden on Mobile) */}
        <div className="absolute bottom-10 left-[5%] rotate-[-4deg] bg-[#0a0a0a] text-[#00ff00] p-5 border-4 border-black shadow-[12px_12px_0px_0px_#ef4444] hidden lg:block z-40 font-mono transition-transform hover:scale-105 hover:rotate-0 duration-300 w-64">
          <p className="text-xs font-black uppercase tracking-[0.2em] mb-2 border-b border-gray-700 pb-1 flex justify-between">
            <span>&gt; STRESS.exe</span>
            <span className="animate-pulse">_</span>
          </p>
          <p className="text-sm font-bold uppercase tracking-widest text-white mb-2">Level: Critical</p>
          <div className="w-full h-4 bg-gray-800 border-2 border-gray-600 overflow-hidden relative">
             <div className="absolute top-0 left-0 h-full w-[95%] bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,#ef4444_5px,#ef4444_10px)] opacity-80"></div>
             <div className="absolute top-0 left-0 w-[95%] h-full bg-red-600 mix-blend-overlay animate-pulse"></div>
          </div>
          <p className="text-xs mt-3 text-right text-yellow-400 font-bold">95% (Dosti Saved Me)</p>
        </div>

        {/* The "God Tier" Title - FIX 2: Responsive text sizes */}
        <div className="relative z-10 text-center mt-10 w-full">
          <h1 className="text-[5rem] sm:text-8xl md:text-[10rem] lg:text-[14rem] font-black leading-[0.85] tracking-tighter drop-shadow-[6px_6px_0px_#fff] md:drop-shadow-[10px_10px_0px_#fff]">
            THE <br /> 
            <span className="relative inline-block text-white mt-2 md:mt-4">
              <span className="relative z-10 px-2 md:px-6 drop-shadow-[4px_4px_0px_#000] md:drop-shadow-[8px_8px_0px_#000]">LEGENDS</span>
              <span className="absolute inset-0 bg-red-600 -rotate-2 -z-10 scale-[1.05] md:scale-110 border-2 md:border-4 border-black shadow-[8px_8px_0px_0px_black] md:shadow-[15px_15px_0px_0px_black]"></span>
            </span>
          </h1>
          
          <div className="mt-16 md:mt-20 space-y-8 relative z-20 w-full">
            <p className="text-2xl sm:text-4xl md:text-6xl font-black italic uppercase text-slate-800 drop-shadow-md">
              Bachelor of <span className="text-black bg-yellow-400 px-2 py-1 border-2 md:border-4 border-black shadow-[4px_4px_0px_0px_#ef4444] md:shadow-[6px_6px_0px_0px_#ef4444] rotate-2 inline-block">Chaos</span>
            </p>
            
            <div className="relative max-w-2xl mx-auto w-full">
              {/* Paperclip */}
              <div className="absolute -top-4 md:-top-6 left-4 md:left-10 text-3xl md:text-5xl z-50 -rotate-12 drop-shadow-md">📎</div>
              
              <p className="text-lg md:text-2xl font-bold text-slate-800 bg-white p-5 md:p-6 border-2 md:border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative z-40 leading-relaxed">
                "Humne degree toh li, par asli padhai canteen mein hui."
                
                {/* Handwriting Note - FIX 3: Moved inside slightly for mobile */}
                <span className="absolute -bottom-6 md:-bottom-8 right-2 md:-right-8 bg-yellow-200 text-black px-3 md:px-4 py-1 md:py-2 text-[10px] md:text-base rotate-3 md:rotate-6 border-2 border-black font-serif font-bold shadow-[4px_4px_0px_0px_black] hover:rotate-0 transition-transform cursor-default z-50">
                  ~ Verified by Backbenchers
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons - FIX 4: Smaller padding and fonts on mobile */}
        <div className="mt-20 md:mt-32 flex flex-col sm:flex-row justify-center gap-6 md:gap-10 relative z-30 w-full sm:w-auto px-4 sm:px-0">
          <Link to="/memories" className="group relative w-full sm:w-auto text-center">
             <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 md:translate-x-3 md:translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300 border-2 md:border-4 border-black"></div>
             <div className="relative px-6 py-4 md:px-12 md:py-6 bg-white border-2 md:border-4 border-black font-black text-xl md:text-2xl uppercase tracking-widest group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 flex items-center justify-center gap-3">
                Explore Scams <span className="text-2xl md:text-3xl">📸</span>
             </div>
          </Link>

          <Link to="/gang" className="group relative w-full sm:w-auto text-center">
             <div className="absolute inset-0 bg-red-600 translate-x-2 translate-y-2 md:translate-x-3 md:translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300 border-2 md:border-4 border-black"></div>
             <div className="relative px-6 py-4 md:px-12 md:py-6 bg-black text-white border-2 md:border-4 border-black font-black text-xl md:text-2xl uppercase tracking-widest group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 flex items-center justify-center gap-3">
                The Mafia <span className="text-2xl md:text-3xl">💀</span>
             </div>
          </Link>
        </div>
      </section>

      {/* --- PRO PLUS: Hacker/Hazard Ticker --- FIX 5: Smaller text on mobile */}
      <div className="bg-[#0a0a0a] border-y-[8px] md:border-y-[12px] border-yellow-400 py-4 md:py-6 rotate-[-2deg] w-[110%] -ml-5 flex overflow-hidden shadow-[0_10px_20px_rgba(0,0,0,0.5)] md:shadow-[0_15px_30px_rgba(0,0,0,0.5)] z-40 relative">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,rgba(255,255,255,0.05)_20px,rgba(255,255,255,0.05)_40px)]"></div>
        <div className="animate-marquee whitespace-nowrap text-2xl md:text-4xl font-black uppercase tracking-[0.2em] text-[#00ff00] flex gap-8 md:gap-12 font-mono">
          <span>&gt; SAMOSA PARTY • LAST BENCHERS • PROXY LAGAO • SEM-1 PASSED • NO ATTENDANCE • EXAM NIGHT TERROR • </span>
          <span>&gt; SAMOSA PARTY • LAST BENCHERS • PROXY LAGAO • SEM-1 PASSED • NO ATTENDANCE • EXAM NIGHT TERROR • </span>
        </div>
      </div>

      {/* --- Section 3: The "Mood" Cards (Ultra Physics) --- */}
      <section className="py-24 md:py-40 px-4 sm:px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 relative overflow-hidden">
         
         {/* Card 1 */}
         <div className="group relative bg-white border-2 md:border-[4px] border-black p-6 sm:p-10 md:p-14 md:rotate-[-3deg] shadow-[12px_12px_0px_0px_#3b82f6] md:shadow-[20px_20px_0px_0px_#3b82f6] hover:rotate-0 hover:-translate-y-2 md:hover:-translate-y-4 hover:shadow-[16px_16px_0px_0px_#3b82f6] md:hover:shadow-[30px_30px_0px_0px_#3b82f6] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] z-10 hover:z-50 w-full">
            <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4 text-[6rem] md:text-[10rem] font-black text-gray-100 -z-10 leading-none select-none pointer-events-none group-hover:text-blue-50 transition-colors">01</div>
            
            <div className="absolute -top-4 md:-top-6 left-1/2 -translate-x-1/2 w-32 md:w-40 h-8 md:h-12 bg-white/60 backdrop-blur-md border border-white/40 shadow-sm rotate-2 z-50"></div>
            
            <h3 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 flex flex-wrap items-center gap-2 md:gap-4 text-black uppercase tracking-tight">
               THE VIBE <span className="text-sm md:text-lg bg-blue-600 text-white px-3 py-1 md:px-4 md:py-2 rotate-3 border-2 border-black shadow-[4px_4px_0px_0px_black] whitespace-nowrap">Verified ✅</span>
            </h3>
            <p className="text-lg md:text-2xl font-bold text-slate-600 leading-relaxed">
               9:00 AM ki class? Hum 10:30 ko library mein chai pee rahe hote the. 
               Asli engineering wahi hai jo exam ke 2 ghante pehle shuru ho.
            </p>
         </div>

         {/* Card 2 */}
         <div className="group relative bg-[#0f172a] border-2 md:border-[4px] border-black p-6 sm:p-10 md:p-14 md:rotate-[3deg] shadow-[12px_12px_0px_0px_#ef4444] md:shadow-[20px_20px_0px_0px_#ef4444] hover:rotate-0 hover:-translate-y-2 md:hover:-translate-y-4 hover:shadow-[16px_16px_0px_0px_#ef4444] md:hover:shadow-[30px_30px_0px_0px_#ef4444] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] z-10 hover:z-50 text-white w-full">
            <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4 text-[6rem] md:text-[10rem] font-black text-slate-800 -z-10 leading-none select-none pointer-events-none group-hover:text-red-900/20 transition-colors">02</div>

            <div className="absolute -top-4 md:-top-6 left-1/2 -translate-x-1/2 w-32 md:w-40 h-8 md:h-12 bg-red-500/40 backdrop-blur-md border border-red-500/50 -rotate-4 z-50"></div>
            
            <h3 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 flex flex-wrap items-center gap-2 md:gap-4 uppercase tracking-tight">
               THE KAND Log <span className="text-sm md:text-lg bg-red-600 text-white px-3 py-1 md:px-4 md:py-2 -rotate-3 uppercase border-2 border-black shadow-[4px_4px_0px_0px_black] animate-pulse whitespace-nowrap">Warning ⚠️</span>
            </h3>
            <p className="text-lg md:text-2xl font-bold text-slate-300 leading-relaxed border-l-4 border-red-500 pl-4 md:pl-6">
               Har semester ka ek alag kissa. Har kisse mein wahi 5 namoone. 
               Yahan secrets safe nahi hain, par dosti solid hai.
            </p>
         </div>
      </section>

      {/* --- Section 4: THE FINAL FOOTER SHOUTOUT --- */}
      <section className="pt-10 md:pt-20 pb-10 px-4 text-center relative max-w-4xl mx-auto w-full">
         <div className="absolute inset-0 bg-[repeating-linear-gradient(-45deg,#000_0,#000_20px,#ffb703_20px,#ffb703_40px)] transform scale-105 md:rotate-1 z-0 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] md:shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] border-2 md:border-4 border-black top-10 md:top-20 bottom-5 md:bottom-10"></div>
         
         <div className="relative inline-block border-[4px] md:border-[6px] border-black p-6 md:p-16 bg-white md:rotate-[-2deg] shadow-[inner_0_0_20px_rgba(0,0,0,0.1)] z-10 hover:rotate-0 transition-transform duration-500 w-full">
            <h4 className="text-4xl sm:text-5xl md:text-8xl font-black uppercase tracking-tighter mb-4 text-black drop-shadow-sm leading-tight">Batch 2026: Sign Off</h4>
            <div className="w-full h-1 md:h-2 bg-black mb-4 md:mb-6"></div>
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-700 uppercase tracking-widest">Dosti Long Live.</p>
            <p className="text-lg sm:text-xl md:text-2xl font-black text-red-600 mt-2 bg-red-50 inline-block px-3 md:px-4 py-1 border-2 border-red-600 rotate-1">Attendance Rest in Peace.</p>
            
            {/* FIX 6: Barcode size scaled for mobile */}
            <div className="mt-8 md:mt-10 font-barcode text-4xl md:text-6xl opacity-40 select-none tracking-widest text-black overflow-hidden truncate">
              ||| ||||| || ||| ||||
            </div>
         </div>
      </section>

    </div>
  );
};

export default Home;