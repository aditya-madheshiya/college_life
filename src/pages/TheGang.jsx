import React, { useRef, useState, useEffect } from 'react';
import TiltCard from '../components/TiltCard';

// 🎵 Apna Gaana Yahan Import Karo 🎵
import bgMusic from '../assets/theme.mp3';

// Photos import
import leaderImg from '../assets/gang/akhilesh.jpeg';
import atmImg from '../assets/gang/aditya.jpg';
import topperImg from '../assets/gang/anuj.jpg'; 
import loverImg from '../assets/gang/vivek.jpeg';
import ghostImg from '../assets/gang/gopal.jpeg';
import rustamImg from '../assets/gang/meraj.jpg';
import specialImg from '../assets/gang/vivek.jpeg';

const TheGang = () => {
  // --- AUDIO LOGIC STARTS HERE ---
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5; // Aawaz 50% rakhi hai
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log("Browser blocked autoplay. User needs to click play.");
      });
    }
  }, []);
  // --- AUDIO LOGIC ENDS HERE ---

  const squad = [
    { name: "Akhilesh", role: "The Leader", power: "Decision Maker", tag: "Sabka Baap", color: "bg-[#FFD700]", image: leaderImg, tilt: "-rotate-2" },
    { name: "Aditya", role: "The ATM", power: "Unlimited Cash", tag: "Udaari King", color: "bg-[#ADFF2F]", image: atmImg, tilt: "rotate-2" },
    { name: "Anuj", role: "The Topper", power: "Notes Supplier", tag: "Padhaku Bacha", color: "bg-[#00BFFF]", image: topperImg, tilt: "-rotate-1" },
    { name: "Vivek", role: "The Lover Boy", power: "Infinite Crushes", tag: "Dilfek", color: "bg-[#FF69B4]", image: loverImg, tilt: "rotate-3" },
    { name: "Gopal ji", role: "The Ghost", power: "Invisibility", tag: "Exam-only Appearance", color: "bg-[#DA70D6]", image: ghostImg, tilt: "-rotate-3" },
    { name: "Meraj", role: "The Chupa Rustam", power: "All on Call", tag: "Class Over hote hi gayab", color: "bg-[#DB70D9]", image: rustamImg, tilt: "rotate-1" },
  ];

  const specialMember = {
    name: "Vivek",
    role: "The All Rounder",
    tag: "One Man Army",
    power: "Video Editing • Master Chef • Code & Vibes • Bike Rider (Bas Petrol refill karao aur kahi le jao)",
    color: "bg-white",
    image: specialImg, 
    tilt: "rotate-0"
  };

  return (
    // FIX 1: overflow-hidden ki jagah overflow-x-hidden lagaya (taki side me scroll na ho, par upar-niche elements cut na hon)
    <div className="min-h-screen bg-[#e5e5f7] bg-[radial-gradient(#444cf7_1px,transparent_1px)] [background-size:20px_20px] py-20 px-4 md:px-6 overflow-x-hidden selection:bg-black selection:text-[#00ff00]">
      
      {/* 🎵 HIDDEN AUDIO TAG 🎵 */}
      <audio ref={audioRef} src={bgMusic} loop hidden />

      {/* 🔊 PRO MUSIC TOGGLE BUTTON 🔊 */}
      <button 
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-[100] bg-black text-white px-4 py-3 font-mono font-black uppercase text-sm border-2 border-white shadow-[4px_4px_0px_0px_#ef4444] hover:scale-105 transition-transform"
      >
        {isPlaying ? '🔇 Mute Vibe' : '🔊 Play Theme'}
      </button>

      <div className="max-w-7xl mx-auto pb-40">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-32 relative">
          <div className="inline-block relative">
            <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-black drop-shadow-[6px_6px_0px_#fff] md:drop-shadow-[8px_8px_0px_#fff] relative z-10">
              The Squad
            </h2>
            <span className="absolute bottom-2 md:bottom-4 left-[-10%] w-[120%] h-4 md:h-8 bg-red-500 z-0 -rotate-1 mix-blend-multiply border-2 border-black"></span>
          </div>
          
          <div className="mt-8 flex justify-center">
            <p className="font-bold text-slate-800 uppercase tracking-[0.4em] text-xs md:text-base border-4 border-black inline-block px-4 md:px-6 py-2 bg-yellow-400 shadow-[6px_6px_0px_0px_black] animate-pulse">
              [ Top Secret Archives ]
            </p>
          </div>
        </div>

        {/* --- MAIN 6 MEMBERS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 gap-y-24 md:gap-y-28 mb-40">
          {squad.map((member, index) => (
            <TiltCard key={index} className="group w-full h-full">
            <div 
              key={index} 
              className={`group relative border-[3px] border-black p-4 md:p-5 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:z-50 hover:-translate-y-4 hover:shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] md:hover:shadow-[25px_25px_0px_0px_rgba(0,0,0,1)] hover:rotate-0 bg-white ${member.tilt}`}
            >
              <div className={`absolute inset-0 opacity-20 -z-10 ${member.color}`}></div>

              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-24 md:w-28 h-8 md:h-10 bg-white/60 backdrop-blur-md border border-white/40 shadow-sm -rotate-2 z-50"></div>
              
              <div className="absolute -top-6 -left-6 md:-top-8 md:-left-8 w-14 h-14 md:w-16 md:h-16 bg-black text-white rounded-full flex items-center justify-center font-black text-2xl md:text-3xl border-4 border-white rotate-[-15deg] z-30 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] animate-[bounce_3s_infinite] group-hover:scale-110 transition-transform">
                {index + 1}
              </div>

              {/* FIX 2: STICKER RESPONSIVE & WHITESPACE-NOWRAP */}
              {/* right-0 (mobile) aur md:-right-4 (PC) set kiya hai. `whitespace-nowrap` se text cut nahi hoga. */}
              <div className="absolute -top-6 right-0 md:-right-4 z-40 bg-yellow-300 border-2 border-black px-3 py-1 md:px-4 md:py-2 shadow-[4px_4px_0px_0px_black] rotate-4 group-hover:rotate-[-4deg] transition-transform duration-300">
                <span className="text-lg md:text-xl font-black uppercase tracking-tight text-black flex items-center gap-1 md:gap-2 whitespace-nowrap">
                  <span className="text-xl md:text-2xl">📍</span> {member.name}
                </span>
              </div>

              <div className="w-full h-64 md:h-72 bg-slate-200 border-4 border-black mb-5 overflow-hidden relative shadow-[inner_0_0_20px_rgba(0,0,0,0.2)]">
                {member.image ? (
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover sepia-[0.4] contrast-125 group-hover:sepia-0 transition-all duration-700 group-hover:scale-110" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl md:text-7xl opacity-40">👤</div>
                )}
                <div className="absolute inset-0 bg-black/5 mix-blend-overlay pointer-events-none"></div>
              </div>

              <div className="mb-5 px-1 md:px-2">
                <h3 className="text-2xl md:text-3xl font-black uppercase leading-none text-black mb-2 tracking-tight">{member.role}</h3>
                <p className="font-bold text-slate-500 italic text-sm underline decoration-wavy decoration-slate-300 underline-offset-4">
                  "{member.tag}"
                </p>
              </div>
              
              <div className="bg-[#0a0a0a] text-[#00ff00] font-mono p-3 md:p-4 border-2 border-black relative overflow-hidden group-hover:shadow-[0_0_15px_rgba(0,255,0,0.4)] transition-shadow">
                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,255,0,0.05)_50%)] [background-size:100%_4px] pointer-events-none"></div>
                
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-gray-500 mb-2 border-b border-gray-800 pb-1 flex justify-between">
                  <span>&gt; C:\Ability.exe</span>
                  <span className="animate-pulse">_</span>
                </p>
                <p className="text-sm md:text-base font-bold uppercase tracking-tight leading-tight">
                  <span className="text-white mr-2">RUN:</span>{member.power}
                </p>
              </div>
            </div>
            </TiltCard>
          ))}
        </div>

        {/* --- SPECIAL ALL ROUNDER CARD --- */}
        <div className="flex justify-center mt-32 relative">
          
          <div className="absolute inset-0 bg-[repeating-linear-gradient(-45deg,#000_0,#000_20px,#ffb703_20px,#ffb703_40px)] transform scale-105 md:scale-110 -rotate-1 z-0 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] md:shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] border-4 border-black"></div>
<TiltCard className="group max-w-5xl w-full z-10">
          <div className="group relative border-[4px] border-black p-6 md:p-14 transition-all duration-500 hover:-translate-y-3 bg-white max-w-5xl w-full z-10 shadow-[inner_0_0_20px_rgba(0,0,0,0.1)] md:shadow-[inner_0_0_40px_rgba(0,0,0,0.1)]">
            
            <div className="absolute -top-6 -left-4 md:-top-8 md:-left-8 bg-red-600 text-white px-4 md:px-8 py-2 md:py-3 font-black text-xl md:text-3xl border-4 border-black rotate-[-4deg] z-50 shadow-[6px_6px_0px_0px_black] md:shadow-[8px_8px_0px_0px_black] group-hover:rotate-[-1deg] transition-transform">
              <span className="animate-pulse mr-1 md:mr-2">🔴</span> SPECIAL: ALL-ROUNDER
            </div>

            <div className="absolute -top-8 right-2 md:-top-10 md:right-12 z-40 bg-black text-white border-2 border-white px-4 md:px-8 py-1 md:py-2 shadow-[4px_4px_0px_0px_#ef4444] md:shadow-[6px_6px_0px_0px_#ef4444] rotate-3 group-hover:rotate-[-2deg] transition-transform">
              <span className="text-lg md:text-3xl font-black uppercase tracking-tighter whitespace-nowrap">
                🔥 {specialMember.name}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center pt-8 md:pt-10">
              
              <div className="w-full h-[20rem] md:h-[28rem] bg-[#f8f9fa] border-4 border-black p-2 md:p-3 relative group-hover:border-red-600 transition-colors duration-300">
                 <div className="w-full h-full border-2 border-black overflow-hidden relative">
                   {specialMember.image ? (
                     <img src={specialMember.image} alt={specialMember.name} className="w-full h-full object-cover filter contrast-125 saturate-150 transition-transform duration-1000 group-hover:scale-110" />
                   ) : (
                     <div className="w-full h-full flex items-center justify-center text-6xl md:text-8xl">🌟</div>
                   )}
                 </div>
                 <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 border-4 border-red-600 text-red-600 font-black text-lg md:text-2xl px-3 md:px-4 py-1 rotate-[-20deg] backdrop-blur-sm drop-shadow-md">
                   VERIFIED
                 </div>
              </div>

              <div className="flex flex-col justify-center">
                <h3 className="text-4xl md:text-7xl font-black uppercase text-black leading-none mb-3 md:mb-4 drop-shadow-sm">{specialMember.role}</h3>
                <p className="font-bold text-red-600 italic text-lg md:text-2xl mb-6 md:mb-10 border-l-4 md:border-l-8 border-red-600 pl-3 md:pl-4 bg-red-50 py-2">"{specialMember.tag}"</p>
                
                <div className="bg-[#0f172a] text-[#38bdf8] p-5 md:p-8 border-4 border-black shadow-[6px_6px_0px_0px_#ef4444] md:shadow-[10px_10px_0px_0px_#ef4444] relative overflow-hidden font-mono">
                   <div className="absolute top-0 left-0 right-0 bg-slate-800 p-2 border-b-2 border-black flex gap-2">
                     <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-red-500"></div>
                     <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-yellow-500"></div>
                     <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-green-500"></div>
                   </div>
                   
                   <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.2em] text-slate-400 mb-2 md:mb-4 mt-4 md:mt-6">
                     &gt; Fetching arsenal...
                   </p>
                   <p className="text-base md:text-2xl font-bold uppercase leading-relaxed text-white">
                     {specialMember.power}
                   </p>
                </div>
              </div>

            </div>
          </div>
          </TiltCard>
        </div>

        {/* --- FOOTER --- */}
        <div className="mt-32 md:mt-40 text-center relative z-20">
          <p className="text-xl md:text-4xl font-black italic bg-white text-black inline-block px-6 md:px-10 py-4 md:py-6 border-4 border-black shadow-[8px_8px_0px_0px_#FFD700] md:shadow-[12px_12px_0px_0px_#FFD700] hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_#ef4444] md:hover:shadow-[20px_20px_0px_0px_#ef4444] transition-all duration-300 cursor-default">
            "Degrees are temporary, Kands are permanent."
          </p>
        </div>

      </div>
    </div>
  );
};

export default TheGang;