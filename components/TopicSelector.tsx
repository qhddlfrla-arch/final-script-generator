import React, { useState } from 'react';
import { ArrowRight, Lightbulb, Target, Wand2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface TopicSelectorProps {
  analysis: string;
  suggestedTopics: string[];
  onSelectTopic: (topic: string) => void;
  isLoading: boolean;
}

const TopicSelector: React.FC<TopicSelectorProps> = ({ analysis, suggestedTopics, onSelectTopic, isLoading }) => {
  const [customTopic, setCustomTopic] = useState('');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handleSuggestClick = (topic: string, idx: number) => {
    setCustomTopic(topic);
    setSelectedIdx(idx);
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomTopic(e.target.value);
    setSelectedIdx(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customTopic.trim()) {
      onSelectTopic(customTopic);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
      {/* Analysis Column */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 backdrop-blur-sm h-fit">
        <div className="flex items-center gap-2 mb-4 text-emerald-400">
          <Lightbulb className="w-5 h-5" />
          <h3 className="font-bold text-lg">AI 구조 분석 결과</h3>
        </div>
        <div className="prose prose-invert prose-sm max-w-none text-gray-300 prose-headings:text-gray-100 prose-strong:text-white max-h-[500px] overflow-y-auto custom-scrollbar">
          <ReactMarkdown>{analysis}</ReactMarkdown>
        </div>
      </div>

      {/* Topic Selection Column */}
      <div className="flex flex-col gap-6">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-400" />
            주제 선택하기
          </h3>
          <p className="text-gray-400 text-sm">
            분석된 구조에 딱 맞는 주제를 추천해 드립니다. <br/>하나를 선택하거나 직접 입력하세요.
          </p>
        </div>

        <div className="grid gap-3">
          {suggestedTopics.map((topic, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSuggestClick(topic, idx)}
              disabled={isLoading}
              className={`text-left p-4 rounded-xl border transition-all duration-200 group
                ${selectedIdx === idx 
                  ? 'bg-indigo-600/20 border-indigo-500 ring-1 ring-indigo-500' 
                  : 'bg-gray-800 border-gray-700 hover:border-indigo-400/50 hover:bg-gray-800/80'
                }
              `}
            >
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium ${selectedIdx === idx ? 'text-white' : 'text-gray-200'}`}>
                  {topic}
                </span>
                {selectedIdx === idx && <div className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]" />}
              </div>
            </button>
          ))}
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-800"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-gray-950 px-2 text-gray-500">또는 직접 입력</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              value={customTopic}
              onChange={handleCustomChange}
              placeholder="원하는 주제를 직접 입력하세요..."
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              disabled={isLoading}
            />
          </div>
          
          <button
            type="submit"
            disabled={isLoading || !customTopic.trim()}
            className={`
              w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-lg transition-all
              ${isLoading 
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/20'
              }
            `}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-gray-500 border-t-white rounded-full animate-spin"></div>
                대본 작성 중...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                이 주제로 대본 생성하기
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TopicSelector;
