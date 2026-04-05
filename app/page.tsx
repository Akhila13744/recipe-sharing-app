"use client";
import React from "react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900">
      {/* 1. Full-Screen Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-50 scale-105"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1543353071-873f17a7a088?q=80&w=1600')" }}
      ></div>

      {/* 2. Gradient Overlay for Depth */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-transparent to-black/60"></div>

      {/* 3. Content Card */}
      <div className="relative z-20 text-center px-6">
        <div className="bg-white/10 backdrop-blur-md p-12 rounded-[3rem] border border-white/20 shadow-2xl">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            Welcome to <span className="text-orange-500">RecipeShare</span> 🍳
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover, share, and book cooking sessions with food lovers 
            around the world.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Link 
              href="/login" 
              className="w-full md:w-48 bg-orange-600 text-white px-8 py-4 rounded-2xl font-black text-lg shadow-xl shadow-orange-900/40 hover:bg-orange-500 hover:-translate-y-1 transition-all active:scale-95"
            >
              Login
            </Link>
            
            <Link 
              href="/register" 
              className="w-full md:w-48 bg-white/20 text-white px-8 py-4 rounded-2xl font-black text-lg border border-white/30 backdrop-blur-sm hover:bg-white/30 transition-all active:scale-95"
            >
              Register
            </Link>
          </div>
        </div>

        {/* Floating Stat or Tagline */}
        <p className="mt-8 text-orange-200 font-bold tracking-widest uppercase text-sm opacity-80">
          Join 5,000+ Home Chefs Today
        </p>
      </div>
    </div>
  );
}