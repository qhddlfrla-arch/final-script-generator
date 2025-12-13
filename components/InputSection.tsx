import React, { useState } from 'react';
import { ArrowRight, FileText, Search, Youtube, Loader2, Tag, Lightbulb, Type, Clock, MessageSquare } from 'lucide-react';
import { extractYoutubeId, fetchYoutubeTranscript } from '../services/youtubeService';

interface InputSectionProps {
  onSubmit: (data: {
    script: string;
    category: string;
    myIdea: string;
    newTitle: string;
    videoLength: string;
    customLength: string;
    scriptStyle: 'dialogue' | 'narration';
  }) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onSubmit, isLoading }) => {
  const [script, setScript] = useState('');
  const [category, setCategory] = useState('');
  const [myIdea, setMyIdea] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [videoLength, setVideoLength] = useState('15분');
  const [customLength, setCustomLength] = useState('');
  const [scriptStyle, setScriptStyle] = useState<'dialogue' | 'narration'>('narration');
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
    if (!script.trim() || !category.trim()) return;
    onSubmit({
      script,
      category,
      myIdea,
      newTitle,
      videoLength,
      customLength,
      scriptStyle
    });
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in">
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
        {/* 1단계: 카테고리 입력 */}
        <div className="space-y-3 bg-gray-900/50 border border-gray-800 rounded-xl p-5">
          <label className="flex items-center gap-2 text-sm font-bold text-gray-300">
            <Tag className="w-4 h-4 text-indigo-500" />
            1단계: 콘텐츠 카테고리 (필수)
          </label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="예: '썰 채널', '건강', '미스터리', '게임', '요리'"
            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-base text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            disabled={isLoading}
            required
          />
          <p className="text-xs text-gray-500">
            이 영상의 카테고리를 입력하여 AI가 적절한 주제를 찾게 합니다.
          </p>
        </div>

        {/* 2단계: 나만의 핵심 지침 */}
        <div className="space-y-3 bg-gray-900/50 border border-gray-800 rounded-xl p-5">
          <label className="flex items-center gap-2 text-sm font-bold text-gray-300">
            <Lightbulb className="w-4 h-4 text-yellow-500" />
            2단계: 나만의 핵심 지침 및 아이디어 (선택)
          </label>
          <textarea
            rows={4}
            value={myIdea}
            onChange={(e) => setMyIdea(e.target.value)}
            placeholder="예: '이 제품의 치명적인 단점을 반드시 언급하고 해결책 제시', '클로징에 Q&A 코너를 삽입하라'"
            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-base text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all resize-none"
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500">
            AI가 최종 대본을 작성할 때 <strong>반드시 반영</strong>해야 할 관점이나 메시지를 입력하세요.
          </p>
        </div>

        {/* 3단계: 새로운 떡상 제목 */}
        <div className="space-y-3 bg-gray-900/50 border border-gray-800 rounded-xl p-5">
          <label className="flex items-center gap-2 text-sm font-bold text-gray-300">
            <Type className="w-4 h-4 text-green-500" />
            3단계: 새로운 떡상 제목 (선택)
          </label>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="직접 입력하거나 비워두면 AI가 3가지 제목을 추천합니다"
            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-base text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500">
            직접 원하는 제목을 입력하거나, 비워두면 AI가 분석 후 떡상할 제목을 추천합니다.
          </p>
        </div>

        {/* 4단계: 예상 영상 길이 */}
        <div className="space-y-3 bg-gray-900/50 border border-gray-800 rounded-xl p-5">
          <label className="flex items-center gap-2 text-sm font-bold text-gray-300">
            <Clock className="w-4 h-4 text-blue-500" />
            4단계: 예상 영상 길이
          </label>
          <div className="flex gap-2 flex-wrap">
            {['8분', '15분', '30분', '사용자입력'].map((length) => (
              <button
                key={length}
                type="button"
                onClick={() => setVideoLength(length)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  videoLength === length
                    ? 'bg-blue-600 text-white border-2 border-blue-500'
                    : 'bg-gray-800 text-gray-300 border-2 border-gray-700 hover:border-blue-500'
                }`}
                disabled={isLoading}
              >
                {length}
              </button>
            ))}
          </div>
          {videoLength === '사용자입력' && (
            <input
              type="text"
              value={customLength}
              onChange={(e) => setCustomLength(e.target.value)}
              placeholder="예: 12분 30초, 또는 2500자"
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-base text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all mt-2"
              disabled={isLoading}
            />
          )}
          <p className="text-xs text-gray-500">
            영상 길이에 맞춰 대본의 분량을 조절합니다.
          </p>
        </div>

        {/* 5단계: 대본 스타일 */}
        <div className="space-y-3 bg-gray-900/50 border border-gray-800 rounded-xl p-5">
          <label className="flex items-center gap-2 text-sm font-bold text-gray-300">
            <MessageSquare className="w-4 h-4 text-purple-500" />
            5단계: 대본 스타일
          </label>
          <div className="flex gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => setScriptStyle('dialogue')}
              className={`flex-1 min-w-[200px] px-4 py-3 rounded-lg font-semibold transition-all ${
                scriptStyle === 'dialogue'
                  ? 'bg-purple-600 text-white border-2 border-purple-500'
                  : 'bg-gray-800 text-gray-300 border-2 border-gray-700 hover:border-purple-500'
              }`}
              disabled={isLoading}
            >
              💬 대화 버전
              <span className="block text-xs font-normal mt-1 opacity-80">
                등장인물 간 대화 형식
              </span>
            </button>
            <button
              type="button"
              onClick={() => setScriptStyle('narration')}
              className={`flex-1 min-w-[200px] px-4 py-3 rounded-lg font-semibold transition-all ${
                scriptStyle === 'narration'
                  ? 'bg-purple-600 text-white border-2 border-purple-500'
                  : 'bg-gray-800 text-gray-300 border-2 border-gray-700 hover:border-purple-500'
              }`}
              disabled={isLoading}
            >
              🎙️ 나레이션 버전
              <span className="block text-xs font-normal mt-1 opacity-80">
                단독 나레이터 형식
              </span>
            </button>
          </div>
          <p className="text-xs text-gray-500">
            대본의 전개 방식을 선택하세요.
          </p>
        </div>

        {/* 6단계: 대본 입력 */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-bold text-gray-300">
            <FileText className="w-4 h-4 text-rose-500" />
            6단계: 벤치마킹할 떡상 대본 (필수)
          </label>
          
          {inputMode === 'url' && (
            <div className="mb-4">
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
                <p className="text-xs text-rose-400 bg-rose-950/30 border border-rose-800 rounded-lg px-3 py-2 mt-2">
                  {transcriptError}
                </p>
              )}
              <p className="text-xs text-gray-500 mt-2">
                유튜브 영상 URL을 입력하면 자동으로 자막을 추출합니다.
              </p>
            </div>
          )}

          <div className="relative group">
            <textarea
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder="여기에 떡상한 유튜브 영상의 자막이나 대본을 붙여넣으세요..."
              className="w-full h-64 bg-gray-900 border border-gray-700 rounded-xl p-5 text-base text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all resize-none shadow-inner leading-relaxed"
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
          disabled={isLoading || !script.trim() || !category.trim()}
          className={`
            w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-lg transition-all transform duration-200
            ${isLoading || !script.trim() || !category.trim()
              ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 hover:scale-[1.02] active:scale-[0.98]'
            }
          `}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-gray-500 border-t-white rounded-full animate-spin"></div>
              대본 분석 및 새로운 대본 생성 중...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              대본 분석 및 새로운 대본 생성 →
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputSection;
