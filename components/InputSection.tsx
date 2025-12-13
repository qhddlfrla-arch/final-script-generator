import React, { useState } from 'react';
import { ArrowRight, FileText, Search, Youtube, Loader2 } from 'lucide-react';
import { extractYoutubeId, fetchYoutubeTranscript } from '../services/youtubeService';

interface InputSectionProps {
  onSubmit: (script: string) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onSubmit, isLoading }) => {
  const [script, setScript] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [isLoadingTranscript, setIsLoadingTranscript] = useState(false);
  const [transcriptError, setTranscriptError] = useState<string | null>(null);
  const [inputMode, setInputMode] = useState<'text' | 'url'>('text');

  const handleFetchTranscript = async () => {
    setTranscriptError(null);
    const videoId = extractYoutubeId(youtubeUrl);
    
    if (!videoId) {
      setTranscriptError('올바른 유튜브 URL을 입력해주세요.');
      return;
    }
    
    setIsLoadingTranscript(true);
    try {
      const transcript = await fetchYoutubeTranscript(videoId);
      setScript(transcript);
      setTranscriptError(null);
    } catch (error: any) {
      setTranscriptError(error.message || '자막을 가져오는데 실패했습니다.');
    } finally {
      setIsLoadingTranscript(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!script.trim()) return;
    onSubmit(script);
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <div className="mb-6 flex gap-2 bg-gray-900 p-1 rounded-lg border border-gray-800">
        <button
          type="button"
          onClick={() => setInputMode('text')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-semibold transition-all ${
            inputMode === 'text'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          <FileText className="w-4 h-4 inline mr-2" />
          직접 입력
        </button>
        <button
          type="button"
          onClick={() => setInputMode('url')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-semibold transition-all ${
            inputMode === 'url'
              ? 'bg-rose-600 text-white shadow-md'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          <Youtube className="w-4 h-4 inline mr-2" />
          유튜브 URL
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {inputMode === 'url' && (
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-bold text-gray-300">
              <Youtube className="w-4 h-4 text-rose-500" />
              유튜브 영상 URL
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-base text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                disabled={isLoadingTranscript || isLoading}
              />
              <button
                type="button"
                onClick={handleFetchTranscript}
                disabled={isLoadingTranscript || isLoading || !youtubeUrl.trim()}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  isLoadingTranscript || isLoading || !youtubeUrl.trim()
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                    : 'bg-rose-600 hover:bg-rose-500 text-white'
                }`}
              >
                {isLoadingTranscript ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  '자막 추출'
                )}
              </button>
            </div>
            {transcriptError && (
              <p className="text-xs text-rose-400 bg-rose-950/30 border border-rose-800 rounded-lg px-3 py-2">
                {transcriptError}
              </p>
            )}
            <p className="text-xs text-gray-500">
              유튜브 영상 URL을 입력하면 자동으로 자막을 추출합니다.
            </p>
          </div>
        )}

        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-bold text-gray-300">
            <FileText className="w-4 h-4 text-rose-500" />
            벤치마킹할 영상 대본 {inputMode === 'url' && '(자동 추출됨)'}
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
