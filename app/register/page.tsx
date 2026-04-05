"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate saving data
    console.log("User Registered Locally:", { name, email, password });
    
    alert("Registration Successful (Local Mode)!");
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleRegister} className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-6 text-orange-600">Register</h2>
        <input 
          className="w-full p-2 mb-4 border rounded" 
          placeholder="Name" 
          onChange={(e) => setName(e.target.value)} 
        />
        <input 
          className="w-full p-2 mb-4 border rounded" 
          placeholder="Email" 
          onChange={(e) => setEmail(e.target.value)} 
        />
        <input 
          className="w-full p-2 mb-6 border rounded" 
          type="password" 
          placeholder="Password" 
          onChange={(e) => setPassword(e.target.value)} 
        />
        <button className="w-full bg-orange-500 text-white p-2 rounded hover:bg-orange-600">
          Sign Up
        </button>
      </form>
    </div>
  );
}