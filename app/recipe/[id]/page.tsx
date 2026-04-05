"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function RecipeDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [stars, setStars] = useState(0);
  const [isDark, setIsDark] = useState(false); // Toggle for demo purposes

  const steps = [
    { desc: "Prepare all fresh ingredients and spices", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400" },
    { desc: "Slow-cook over medium heat for aromatic flavor", img: "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=400" },
    { desc: "Simmer until the texture is perfectly rich", img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400" },
    { desc: "Garnish with fresh herbs and serve hot", img: "https://images.unsplash.com/photo-1543353071-873f17a7a088?w=400" }
  ];

  return (
    <div className={`min-h-screen w-full relative font-sans overflow-x-hidden transition-colors duration-500 ${isDark ? "text-white" : "text-stone-900"}`}>
      
      {/* --- FULL SCREEN IMAGE BACKGROUND --- */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1543362906-acfc16c67564?q=80&w=1600" 
          className="w-full h-full object-cover"
          alt="Fresh Ingredients"
        />
        {/* Dynamic Overlay: Darker in dark mode, lighter in light mode */}
        <div className={`absolute inset-0 transition-opacity duration-500 ${isDark ? "bg-black/70" : "bg-black/40"} backdrop-blur-[1px]`} />
      </div>

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10 py-10 md:py-16 px-4 md:px-10">
        <div className="max-w-6xl mx-auto">
          
          {/* Main Card (Glassmorphism) */}
          <div className={`backdrop-blur-3xl shadow-2xl rounded-[4rem] border overflow-hidden transition-all duration-500 ${
            isDark ? "bg-black/40 border-white/10" : "bg-white/85 border-white/40"
          }`}>
            
            {/* --- NEW TRANSPARENT HEADER (Replaces Black Box) --- */}
            <div className="relative p-12 md:p-24 text-center border-b border-white/10">
              {/* Theme Toggle for Preview */}
              <button 
                onClick={() => setIsDark(!isDark)}
                className="absolute top-10 right-10 bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20 hover:scale-110 transition-all"
              >
                {isDark ? "☀️" : "🌙"}
              </button>

              <button 
                onClick={() => router.back()} 
                className={`absolute top-10 left-10 px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest transition-all border z-20 ${
                  isDark ? "bg-white/10 text-white border-white/20 hover:bg-white hover:text-black" : "bg-stone-900 text-white border-stone-900 hover:bg-white hover:text-stone-900"
                }`}
              >
                ← BACK
              </button>

              <div className="relative z-10">
                <div className="inline-block bg-orange-600 px-5 py-1.5 rounded-full text-[10px] font-black text-white uppercase tracking-[0.2em] mb-8 shadow-xl shadow-orange-900/30">
                  RECIPE #{id} MASTERCLASS
                </div>
                
                <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 leading-none drop-shadow-sm">
                  Cooking Instructions
                </h1>
                
                <p className={`text-lg font-medium max-w-xl mx-auto ${isDark ? "text-stone-400" : "text-stone-600"}`}>
                  Master the art of professional cooking with our guided steps.
                </p>
              </div>
            </div>

            {/* Instruction Gallery Section */}
            <div className="p-8 md:p-20">
              <h2 className="text-4xl font-black mb-12 tracking-tight">Step-by-Step Gallery</h2>
              
              <div className="flex gap-8 overflow-x-auto pb-10 snap-x no-scrollbar">
                {steps.map((step, i) => (
                  <div key={i} className={`min-w-[340px] snap-center p-6 rounded-[3rem] border transition-all duration-500 hover:-translate-y-2 ${
                    isDark ? "bg-white/5 border-white/10 shadow-none" : "bg-white border-stone-100 shadow-xl shadow-stone-900/5"
                  }`}>
                    <div className="overflow-hidden rounded-[2.5rem] mb-6 shadow-lg">
                      <img 
                        src={step.img} 
                        className="h-64 w-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        alt="Step" 
                      />
                    </div>
                    <span className="text-orange-600 font-black text-[10px] uppercase tracking-widest italic">Phase 0{i + 1}</span>
                    <p className="text-2xl font-black mt-2 leading-tight">{step.desc}</p>
                  </div>
                ))}
              </div>

              {/* Review / Rating Footer Section */}
              <div className={`mt-16 p-10 md:p-16 rounded-[4rem] border transition-all duration-500 ${
                isDark ? "bg-white/5 border-white/10" : "bg-stone-50 border-stone-100 shadow-inner"
              }`}>
                <h3 className="text-3xl font-black mb-8 tracking-tight">Share your review, Akhila!</h3>
                
                <div className="flex gap-3 mb-10">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button 
                      key={s} 
                      onClick={() => setStars(s)} 
                      className={`text-5xl transition-all hover:scale-125 ${s <= stars ? "text-orange-500" : isDark ? "text-stone-800" : "text-stone-200"}`}
                    >
                      ★
                    </button>
                  ))}
                </div>

                <textarea 
                  placeholder="How was the taste? Write your experience..." 
                  className={`w-full p-8 rounded-[2.5rem] border outline-none h-40 mb-8 text-lg font-medium transition-all shadow-inner ${
                    isDark ? "bg-white/5 border-white/10 focus:border-orange-500 focus:bg-white/10" : "bg-white border-stone-200 focus:border-orange-500"
                  }`}
                />

                <div className="flex flex-col sm:flex-row gap-6">
                  <button className="flex-1 bg-orange-600 text-white py-6 rounded-[2rem] font-black text-xl hover:bg-orange-500 shadow-2xl shadow-orange-900/20 active:scale-95 transition-all">
                    SUBMIT REVIEW
                  </button>
                  <button className={`px-12 py-6 rounded-[2rem] font-black text-xl transition-all active:scale-95 ${
                    isDark ? "bg-white text-black hover:bg-orange-50" : "bg-stone-900 text-white hover:bg-stone-800"
                  }`}>
                    SAVE RECIPE
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}