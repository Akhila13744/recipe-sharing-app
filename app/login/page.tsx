"use client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-stone-900">
      <div className="absolute inset-0 z-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1600')" }}></div>

      <form onSubmit={(e) => { e.preventDefault(); router.push("/dashboard"); }}
        className="relative z-10 bg-white/10 backdrop-blur-2xl p-12 rounded-[3rem] shadow-2xl w-full max-w-md border border-white/10 text-white">
        <h2 className="text-4xl font-black text-center mb-2">Welcome Chef</h2>
        <p className="text-stone-400 text-center mb-10 font-medium">Sign in to your kitchen</p>
        
        <div className="space-y-4">
          <input type="email" placeholder="Email" required className="w-full p-4 rounded-2xl bg-white/10 border-none placeholder-stone-400 text-white focus:ring-2 focus:ring-orange-500 outline-none" />
          <input type="password" placeholder="Password" required className="w-full p-4 rounded-2xl bg-white/10 border-none placeholder-stone-400 text-white focus:ring-2 focus:ring-orange-500 outline-none" />
          <button className="w-full bg-orange-600 p-4 rounded-2xl font-black text-lg hover:bg-orange-500 transition-all shadow-lg shadow-orange-900/30">
            Sign In
          </button>
        </div>
      </form>
    </div>
  );
}