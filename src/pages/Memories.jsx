import React, { useState, useRef, useEffect } from 'react';

// 🎵 1. Yahan apna gaana import karo
import bgMusic from '../assets/theme1.mp3';

// 📸 2. Apni photos yahan import karo (Apne path ke hisaab se)
import pic1 from '../assets/memories/1.jpg';
// import pic2 from '../assets/memories/2.jpg';
// import pic3 from '../assets/memories/3.jpg';

const Memories = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeCard, setActiveCard] = useState(null); 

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
      audioRef.current.volume = 0.5; // Aawaz 50%
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log("Browser blocked autoplay. User needs to click play.");
      });
    }
  }, []);
  // --- AUDIO LOGIC ENDS HERE ---


  const filters = ['All', 'Canteen', 'Exams', 'Bunks', 'Trips'];

  // 📸 3. YAHAN APNI PHOTOS LAGAANA HAI (`image: pic1`, `image: pic2` aise karke)
  // Maine abhi example ke liye null rakha hai, wahan apni import ki hui photo ka naam likh dena.
  const memoriesData = [
    { id: 1, title: "Samosa Fight", category: "Canteen", story: "Mera samosa kisne khaya? Aaj tak raaz hai.", span: "col-span-1 row-span-1 md:col-span-2 md:row-span-2", tilt: "-rotate-2", tape: "bg-red-500/50", image: pic1 }, // <- Yahan image: pic1 daalo
    { id: 2, title: "Library Sleep", category: "Exams", story: "Pura syllabus kal padhenge (kal kabhi nahi aaya).", span: "col-span-1 row-span-1", tilt: "rotate-3", tape: "bg-yellow-400/50", image: null }, // <- image: pic2
    { id: 3, title: "Mass Bunk", category: "Bunks", story: "CR ne dhokha diya, sabki proxy lag gayi.", span: "col-span-1 row-span-1", tilt: "-rotate-4", tape: "bg-blue-400/50", image: null },
    { id: 4, title: "Goa Plan Fail", category: "Trips", story: "Ticket book ho gayi, par baap ne paise nahi diye.", span: "col-span-1 row-span-1 md:col-span-2 md:row-span-1", tilt: "rotate-2", tape: "bg-green-400/50", image: pic1 },
    { id: 5, title: "Chai over HOD", category: "Canteen", story: "HOD saamne se gaya, hum chai peete rahe.", span: "col-span-1 row-span-1", tilt: "rotate-6", tape: "bg-purple-400/50", image: null },
    { id: 6, title: "Night before Viva", category: "Exams", story: "Ratna shuru. External toh apna bhai hai.", span: "col-span-1 row-span-1", tilt: "-rotate-3", tape: "bg-pink-400/50", image: null },
    // Tum aise hi aur bhi cards add kar sakte ho neeche...
  ];

  // Dummy loop hata diya, ab seedha tumhara data filter hoga
  const filteredGallery = activeFilter === 'All' 
    ? memoriesData 
    : memoriesData.filter(item => item.category === activeFilter);

  const handleCardTap = (id) => {
    setActiveCard(activeCard === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-[#f4f4f5] py-20 px-6 overflow-hidden">
      
      {/* 🎵 HIDDEN AUDIO TAG 🎵 */}
      <audio ref={audioRef} src={bgMusic} loop hidden />

      {/* 🔊 PRO MUSIC TOGGLE BUTTON 🔊 */}
      <button 
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-[100] bg-black text-white px-4 py-3 font-mono font-black uppercase text-sm border-2 border-white shadow-[4px_4px_0px_0px_#ef4444] hover:scale-105 transition-transform"
      >
        {isPlaying ? '🔇 Mute Vibe' : '🔊 Play Theme'}
      </button>

      {/* --- HEADER --- */}
      <div className="text-center mb-16 relative">
        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-slate-900 mb-4">
          The <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">Blackmail</span> Archive
        </h1>
        <p className="text-xl font-bold text-slate-500 italic">Tap any photo to reveal the scandal. 🤫</p>
      </div>

      {/* --- FILTER BUTTONS --- */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => {
              setActiveFilter(filter);
              setActiveCard(null); 
            }}
            className={`px-6 py-2 border-2 border-black font-black uppercase tracking-widest text-sm transition-all duration-300 ${
              activeFilter === filter 
                ? 'bg-black text-white shadow-[6px_6px_0px_0px_#ef4444] translate-x-[-2px] translate-y-[-2px]' 
                : 'bg-white text-black shadow-[4px_4px_0px_0px_black] hover:bg-gray-100 hover:-translate-y-1'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* --- BENTO/MASONRY GALLERY --- */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 auto-rows-[250px] grid-flow-dense">
          
          {filteredGallery.map((item) => (
            <div 
              key={item.id}
              onClick={() => handleCardTap(item.id)} 
              className={`group relative w-full h-full bg-white border-2 border-black p-3 pb-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-500 cursor-pointer 
                ${item.tilt} ${item.span} 
                ${activeCard === item.id ? 'z-50 shadow-none translate-x-1 translate-y-1' : 'hover:z-50 md:hover:shadow-none md:hover:translate-x-1 md:hover:translate-y-1'}
              `}
            >
              {/* Virtual Tape */}
              <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 border border-black/20 backdrop-blur-sm z-30 ${item.tape}`}></div>
              
              <div className="w-full h-full relative overflow-hidden border-2 border-black bg-slate-100">
                
                {/* 1. The Hidden Secret */}
                <div className="absolute inset-0 bg-yellow-200 p-4 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl mb-2">🤫</span>
                  <p className="font-handwriting font-black text-lg leading-tight text-slate-800">
                    "{item.story}"
                  </p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase mt-4 md:hidden">Tap to close</p>
                </div>

                {/* 2. The Main Image with Fallback Logic */}
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className={`absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-500 
                      ${activeCard === item.id 
                        ? '-translate-y-full grayscale-0' 
                        : 'grayscale md:group-hover:-translate-y-full md:group-hover:grayscale-0'
                      }
                    `}
                  />
                ) : (
                  // Agar image nahi dali hai toh ye blank box dikhega taaki app crash na ho
                  <div className={`absolute inset-0 w-full h-full flex items-center justify-center bg-gray-300 z-10 transition-transform duration-500 
                      ${activeCard === item.id ? '-translate-y-full' : 'md:group-hover:-translate-y-full'}
                  `}>
                    <span className="text-4xl opacity-50">📸</span>
                  </div>
                )}

                {/* Category Badge */}
                <div className={`absolute bottom-2 right-2 bg-black text-white text-[10px] px-2 py-1 font-bold uppercase z-20 transition-opacity duration-300 
                  ${activeCard === item.id ? 'opacity-0' : 'md:group-hover:opacity-0'}
                `}>
                  {item.category}
                </div>
              </div>

              {/* Photo Title */}
              <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end">
                <p className="font-black uppercase text-sm truncate">{item.title}</p>
                <p className="font-bold text-[10px] text-slate-400">#{item.id}</p>
              </div>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Memories;