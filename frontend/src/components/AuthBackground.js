import React from 'react';
import { Wallet } from 'lucide-react';

const AuthBackground = ({ children }) => {
  return (
    <div className="flex min-h-screen text-white flex-col md:flex-row">
      {/* Left panel (60% width on desktop) */}
      <div className="hidden md:flex md:w-[60%] bg-[#0F172A] p-12 flex-col justify-center items-center relative overflow-hidden">
        {/* Subtle decorative element */}
        <Wallet 
          className="absolute -top-10 -right-10 text-slate-800 opacity-20" 
          size={800} 
          strokeWidth={0.5}
        />
        
        <div className="relative z-10 text-center flex flex-col items-center max-w-2xl">
          <div className="flex items-center space-x-4 mb-8">
            <Wallet size={80} className="text-blue-500" />
            <h1 className="text-7xl font-bold tracking-tight">SpendWise</h1>
          </div>
          <p className="text-3xl text-slate-400 font-light">
            Track smarter. Spend wiser.
          </p>
        </div>
      </div>

      {/* Right panel (40% width on desktop, 100% on mobile) */}
      <div className="w-full md:w-[40%] bg-[#1E293B] flex flex-col justify-center items-center p-6 min-h-screen md:min-h-0">
        {/* Mobile branding */}
        <div className="md:hidden flex items-center space-x-2 mb-8">
          <Wallet size={32} className="text-blue-500" />
          <h1 className="text-3xl font-bold">SpendWise</h1>
        </div>
        
        <div className="w-full max-w-lg">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthBackground;
