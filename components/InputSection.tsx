import React, { useState } from 'react';
import { ArrowRight, FileText, Search } from 'lucide-react';

interface InputSectionProps {
  onSubmit: (script: string) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onSubmit, isLoading }) => {
  const [script, setScript] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!script.trim()) return;
    onSubmit(script);
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-bold text-gray-300">
            <FileText className="w-4 h-4 text-rose-500" />
            벤치마킹할 영상 대본 (원본)
          </label>
          <div className="relative group">
            <textarea
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder="여기에 떡상한 유튜브 영상의 자막이나 대본을 붙여넣으세요..."
              className="w-full h-64 bg-gray-900 border border-gray-700 rounded-xl p-5 text-base text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none shadow-inner leading-relaxed"
              disabled={isLoading}
              required
            />
            <div className="absolute bottom-4 right-4 text-xs text-gray-500 font-medium bg-gray-900/90 px-2 py-1 rounded border border-gray-800">
              {script.length.toLocaleString()} 자
            </div>
          </div>
          <p className="text-xs text-gray-500">
            AI가 이 대본의 훅, 구조, 리텐션 장치를 정밀 분석합니다.
          </p>
        </div>

        <button
          type="submit"
          disabled={isLoading || !script.trim()}
          className={`
            w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-lg transition-all transform duration-200
            ${isLoading 
              ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 hover:scale-[1.02] active:scale-[0.98]'
            }
          `}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-gray-500 border-t-white rounded-full animate-spin"></div>
              구조 분석 중...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              대본 분석하고 주제 추천받기
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputSection;
