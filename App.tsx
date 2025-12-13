import React, { useState } from 'react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import TopicSelector from './components/TopicSelector';
import ResultSection from './components/ResultSection';
import { analyzeScriptAndSuggestTopics, generateFinalScript } from './services/geminiService';
import { AppStep, AnalysisResponse, FinalResult } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [appStep, setAppStep] = useState<AppStep>(AppStep.INPUT);
  const [originalScript, setOriginalScript] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [myIdea, setMyIdea] = useState<string>("");
  const [newTitle, setNewTitle] = useState<string>("");
  const [videoLength, setVideoLength] = useState<string>("");
  const [customLength, setCustomLength] = useState<string>("");
  const [scriptStyle, setScriptStyle] = useState<'dialogue' | 'narration'>('narration');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);
  const [finalResult, setFinalResult] = useState<FinalResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Step 1: User submits script -> Analyze
  const handleAnalyze = async (data: {
    script: string;
    category: string;
    myIdea: string;
    newTitle: string;
    videoLength: string;
    customLength: string;
    scriptStyle: 'dialogue' | 'narration';
  }) => {
    setOriginalScript(data.script);
    setCategory(data.category);
    setMyIdea(data.myIdea);
    setNewTitle(data.newTitle);
    setVideoLength(data.videoLength);
    setCustomLength(data.customLength);
    setScriptStyle(data.scriptStyle);
    setAppStep(AppStep.ANALYZING);
    setError(null);
    try {
      const response = await analyzeScriptAndSuggestTopics(
        data.script,
        data.category,
        data.newTitle
      );
      setAnalysisResult(response);
      setAppStep(AppStep.TOPIC_SELECTION);
    } catch (err: any) {
      console.error(err);
      setError("대본 분석에 실패했습니다. 입력 내용을 확인하거나 잠시 후 다시 시도해주세요.");
      setAppStep(AppStep.ERROR);
    }
  };

  // Step 2: User selects topic -> Generate Script
  const handleGenerateScript = async (topic: string) => {
    if (!analysisResult || !originalScript) return;
    
    setAppStep(AppStep.GENERATING);
    setError(null);
    try {
      const finalLength = videoLength === '사용자입력' ? customLength : videoLength;
      const script = await generateFinalScript({
        originalScript,
        analysis: analysisResult.analysis,
        targetTopic: topic,
        category,
        myIdea,
        newTitle,
        videoLength: finalLength,
        scriptStyle
      });
      setFinalResult({
        analysis: analysisResult.analysis,
        generatedScript: script,
        topic: topic,
        category,
        title: newTitle,
        videoLength: finalLength,
        scriptStyle
      });
      setAppStep(AppStep.COMPLETED);
    } catch (err: any) {
      console.error(err);
      setError("대본 생성에 실패했습니다.");
      setAppStep(AppStep.TOPIC_SELECTION); // Stay on selection screen if failed
    }
  };

  const handleReset = () => {
    setOriginalScript("");
    setCategory("");
    setMyIdea("");
    setNewTitle("");
    setVideoLength("");
    setCustomLength("");
    setScriptStyle('narration');
    setAnalysisResult(null);
    setFinalResult(null);
    setAppStep(AppStep.INPUT);
    setError(null);
  };

  const handleBackToTopics = () => {
    setAppStep(AppStep.TOPIC_SELECTION);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col font-sans">
      <Header />
      
      <main className="flex-1 w-full px-4 py-8 md:py-12">
        {/* Intro Text - Only show on INPUT step */}
        {appStep === AppStep.INPUT && (
          <div className="text-center mb-12 space-y-4 max-w-2xl mx-auto animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-400 break-keep">
              검증된 흥행 공식을 <br/>
              <span className="text-indigo-500">내 영상에 복제하세요.</span>
            </h2>
            <p className="text-gray-400 text-lg break-keep">
              떡상한 유튜브 영상의 대본을 넣으세요. <br className="hidden md:block"/>
              AI가 구조를 완벽 분석하고, 당신의 주제로 재탄생시킵니다.
            </p>
          </div>
        )}

        {/* Input Form */}
        {(appStep === AppStep.INPUT || appStep === AppStep.ANALYZING) && (
          <InputSection 
            onSubmit={handleAnalyze} 
            isLoading={appStep === AppStep.ANALYZING} 
          />
        )}

        {/* Topic Selection */}
        {(appStep === AppStep.TOPIC_SELECTION || appStep === AppStep.GENERATING) && analysisResult && (
          <TopicSelector 
            analysis={analysisResult.analysis}
            suggestedTopics={analysisResult.suggestedTopics}
            onSelectTopic={handleGenerateScript}
            isLoading={appStep === AppStep.GENERATING}
          />
        )}

        {/* Results */}
        {appStep === AppStep.COMPLETED && finalResult && (
           <ResultSection 
             result={finalResult} 
             onReset={handleReset} 
             onBack={handleBackToTopics}
           />
        )}

        {/* Error Message */}
        {error && (
          <div className="max-w-xl mx-auto mt-6 p-4 bg-red-900/20 border border-red-800 rounded-lg flex items-center gap-3 text-red-200 animate-pulse">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-8 text-center border-t border-gray-900 mt-auto bg-gray-950">
        <p className="text-gray-600 text-sm font-medium">© {new Date().getFullYear()} ViralScript AI. Built for Creators.</p>
      </footer>
    </div>
  );
};

export default App;
