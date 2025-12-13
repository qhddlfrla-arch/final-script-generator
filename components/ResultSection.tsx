import React from 'react';
import ReactMarkdown from 'react-markdown';
import { FinalResult } from '../types';
import { Copy, RefreshCw, CheckCheck, FileText, ArrowLeft } from 'lucide-react';

interface ResultSectionProps {
  result: FinalResult;
  onReset: () => void;
  onBack: () => void;
}

const ResultSection: React.FC<ResultSectionProps> = ({ result, onReset, onBack }) => {
  const [copiedScript, setCopiedScript] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.generatedScript);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 animate-fade-in">
      
      {/* Top Controls */}
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          주제 다시 선택
        </button>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg text-sm font-medium transition-colors border border-gray-700"
        >
          <RefreshCw className="w-4 h-4" />
          처음부터 다시하기
        </button>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden shadow-2xl">
        {/* Toolbar */}
        <div className="bg-gray-900 border-b border-gray-700 p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 mb-1">
              <FileText className="w-5 h-5" />
              <h2 className="font-bold text-lg text-white">생성된 대본</h2>
            </div>
            <p className="text-sm text-gray-500">
              주제: <span className="text-gray-300 font-medium">{result.topic}</span>
            </p>
          </div>
          
          <button
            onClick={handleCopy}
            className={`
              flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all
              ${copiedScript 
                ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
              }
            `}
          >
            {copiedScript ? <CheckCheck className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedScript ? "복사완료!" : "대본 전체 복사"}
          </button>
        </div>
        
        {/* Content */}
        <div className="p-6 md:p-10 bg-gray-900 min-h-[600px]">
           <div className="prose prose-invert prose-lg max-w-none prose-p:leading-relaxed prose-headings:text-indigo-300 prose-em:text-gray-400 prose-em:not-italic prose-strong:text-white">
             <ReactMarkdown>{result.generatedScript}</ReactMarkdown>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ResultSection;
