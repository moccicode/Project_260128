
import React, { useState, useMemo } from 'react';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import { GeminiService } from './services/geminiService';
import { AppStep, UserInput, AnalysisResult } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const geminiService = useMemo(() => new GeminiService(), []);

  const handleProcess = async (input: UserInput) => {
    setStep(AppStep.LOADING);
    setError(null);
    try {
      const generatedResult = await geminiService.generateInteractiveContent(input);
      setResult(generatedResult);
      setStep(AppStep.RESULT);
    } catch (err: any) {
      console.error(err);
      setError(err.message || '콘텐츠 생성 중 오류가 발생했습니다. 다시 시도해 주세요.');
      setStep(AppStep.IDLE);
    }
  };

  const handleReset = () => {
    setStep(AppStep.IDLE);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-200">
              A
            </div>
            <div>
              <h1 className="font-black text-slate-900 leading-none">A2I STUDIO</h1>
              <p className="text-[10px] text-slate-400 font-bold tracking-tighter uppercase mt-1">Article To Interactive AI</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <span className="text-xs font-bold text-slate-400">STATUS: {step === AppStep.LOADING ? 'PROCESSING' : 'READY'}</span>
            <div className={`w-3 h-3 rounded-full ${step === AppStep.LOADING ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`}></div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {step === AppStep.IDLE && (
          <div className="max-w-2xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                단순한 요약을 넘어,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">체험하는 뉴스</span>를 만듭니다
              </h2>
              <p className="text-slate-500 text-lg">
                기사 링크를 입력하면 AI가 핵심을 분석하고,<br />
                독자가 몰입할 수 있는 인터랙티브 웹 콘텐츠를 즉시 설계합니다.
              </p>
            </div>
            
            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm font-medium flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                {error}
              </div>
            )}

            <InputForm onSubmit={handleProcess} isLoading={false} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
              <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm text-center">
                <div className="text-2xl mb-3">📰</div>
                <h3 className="font-bold text-slate-800 text-sm">심층 기사 분석</h3>
                <p className="text-xs text-slate-400 mt-1">팩트 중심의 요약과<br/>심층 구조 파악</p>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm text-center">
                <div className="text-2xl mb-3">🎮</div>
                <h3 className="font-bold text-slate-800 text-sm">UX 인터랙션 설계</h3>
                <p className="text-xs text-slate-400 mt-1">독자 참여를 유도하는<br/>다양한 참여 요소</p>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm text-center">
                <div className="text-2xl mb-3">💻</div>
                <h3 className="font-bold text-slate-800 text-sm">코드 자동 생성</h3>
                <p className="text-xs text-slate-400 mt-1">즉시 실행 가능한<br/>단일 HTML 패키지</p>
              </div>
            </div>
          </div>
        )}

        {step === AppStep.LOADING && (
          <div className="max-w-2xl mx-auto py-20 text-center space-y-8 animate-in fade-in duration-500">
            <div className="relative inline-block">
              <div className="w-32 h-32 border-8 border-slate-100 border-t-blue-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-3xl">🤖</div>
            </div>
            <div className="space-y-4">
              <h2 className="text-2xl font-black text-slate-900">AI가 작업을 수행 중입니다...</h2>
              <div className="flex flex-col items-center gap-2">
                 <p className="text-slate-400 text-sm animate-pulse flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> 기사 텍스트 파싱 중
                 </p>
                 <p className="text-slate-400 text-sm animate-pulse delay-75 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> 인터랙션 UX 로직 기획 중
                 </p>
                 <p className="text-slate-400 text-sm animate-pulse delay-150 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> 웹 퍼블리싱 코드 생성 중
                 </p>
              </div>
              <p className="text-slate-400 text-xs italic mt-4">복잡한 주제의 경우 최대 1분 정도 소요될 수 있습니다.</p>
            </div>
          </div>
        )}

        {step === AppStep.RESULT && result && (
          <ResultDisplay result={result} onReset={handleReset} />
        )}
      </main>

      <footer className="bg-slate-900 text-slate-500 py-12 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <p className="text-xs font-bold tracking-widest uppercase">Powered by Gemini 3 & A2I Automation Engine</p>
          <p className="text-[10px] opacity-50">© 2024 A2I STUDIO. All rights reserved. 본 도구는 교육 및 프로토타이핑 목적으로 제작되었습니다.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
