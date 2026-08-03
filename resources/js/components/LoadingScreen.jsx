import React from 'react';
import { Wallet, Sparkles } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-slate-950 text-slate-100 p-6 py-10">
      {/* Top Spacer for perfect vertical centering */}
      <div></div>

      {/* Main Center Content */}
      <div className="flex flex-col items-center justify-center text-center space-y-6">
        {/* Animated Glowing Ring & Logo Container */}
        <div className="relative flex items-center justify-center">
          <div className="absolute w-24 h-24 rounded-3xl bg-indigo-600/30 blur-xl animate-pulse"></div>
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-indigo-400 p-0.5 shadow-2xl animate-bounce duration-1000">
            <div className="w-full h-full rounded-[22px] bg-slate-950 flex items-center justify-center">
              <Wallet className="w-10 h-10 text-indigo-400" />
            </div>
          </div>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-300 to-emerald-400 bg-clip-text text-transparent flex items-center justify-center gap-2">
            MoneyManager <Sparkles className="w-5 h-5 text-amber-400 animate-spin" />
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 font-medium">
            Kelola Keuangan Cerdas & Terorganisir
          </p>
        </div>

        {/* Loading Spinner Indicator */}
        <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 pt-2">
          <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <span>Memuat Aplikasi...</span>
        </div>
      </div>

      {/* Watermark Footer (Cleanly positioned at bottom) */}
      <div className="text-center">
        <p className="text-[11px] font-medium text-slate-500 tracking-wider">
          © 2026 Arsy Sihabuddin Attar
        </p>
      </div>
    </div>
  );
}
