import React from 'react';
import { Sparkles, Youtube } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-5 px-4 md:px-8 border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-red-600 to-rose-600 p-2 rounded-xl shadow-lg shadow-red-900/20">
            <Youtube className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight">ViralScript AI</h1>
            <p className="text-xs text-gray-400 font-medium">성공 공식을 복제하다</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 text-sm text-indigo-400 font-medium px-3 py-1 bg-indigo-500/10 rounded-full border border-indigo-500/20">
          <Sparkles className="w-4 h-4" />
          <span>Gemini 2.5 기반</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
