"use client";
import React from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();

  // Mock User Data
  const user = {
    name: "Akhila M",
    email: "aakila0000ak@gmail.com",
    role: "Premium Chef",
    joinDate: "March 2026",
    stats: { uploads: 12, bookings: 5, orders: 8 }
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      {/* Header / Cover */}
      <div className="h-60 bg-gradient-to-r from-orange-500 to-orange-700 relative">
        <button 
          onClick={() => router.push("/dashboard")}
          className="absolute top-8 left-8 bg-white/20 backdrop-blur-md text-white px-6 py-2 rounded-full font-bold hover:bg-white/30 transition-all"
        >
          ← Back to Kitchen
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-6 -mt-20 relative z-10">
        <div className="bg-white rounded-[3rem] shadow-2xl p-10 border border-stone-100">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
            {/* Profile Picture */}
            <div className="w-40 h-40 bg-stone-200 rounded-full border-8 border-white shadow-lg flex items-center justify-center text-6xl">
              👩‍💻
            </div>
            
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-black text-stone-900">{user.name}</h1>
              <p className="text-orange-600 font-bold uppercase tracking-widest text-sm">{user.role}</p>
              <p className="text-stone-400 mt-1">{user.email}</p>
            </div>

            <button className="md:ml-auto bg-stone-900 text-white px-8 py-3 rounded-2xl font-black hover:bg-orange-600 transition-all">
              Edit Profile
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 mb-12 text-center">
            <div className="bg-stone-50 p-6 rounded-3xl">
              <p className="text-3xl font-black text-stone-900">{user.stats.uploads}</p>
              <p className="text-stone-400 text-xs font-bold uppercase">Recipes</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-3xl">
              <p className="text-3xl font-black text-stone-900">{user.stats.bookings}</p>
              <p className="text-stone-400 text-xs font-bold uppercase">Classes</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-3xl">
              <p className="text-3xl font-black text-stone-900">{user.stats.orders}</p>
              <p className="text-stone-400 text-xs font-bold uppercase">Orders</p>
            </div>
          </div>

          {/* Activity Tabs */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-stone-900 border-b-2 border-stone-100 pb-4">Recent Orders</h2>
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl border border-stone-100">
                <div className="flex items-center gap-4">
                  <span className="text-2xl">📦</span>
                  <div>
                    <p className="font-bold text-stone-800">Ingredient Kit #{1024 + i}</p>
                    <p className="text-xs text-stone-400">Delivered on April {i + 1}, 2026</p>
                  </div>
                </div>
                <span className="text-orange-600 font-black text-sm">$24.99</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}