import React, { useState, useEffect, useRef } from 'react';
import { Youtube, Sparkles, AlertCircle, FileText, Link as LinkIcon, ArrowUp, Sun, Moon, ExternalLink, Check, Search, Trash2, AlignLeft, Loader2 } from 'lucide-react';
import { Button } from './components/Button';
import { ResultDisplay } from './components/ResultDisplay';
import { transcribeUrl, analyzeTranscript, generateQuickSummary, generateConceptImage } from './services/geminiService';
import { LoadingState } from './types';

type InputMode = 'url' | 'text';

const App: React.FC = () => {
  const [mode, setMode] = useState<InputMode>('text');
  const [theme, setTheme] = useState<'light' | 'dark'>(
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );
  
  const [url, setUrl] = useState('');
  const [textInput, setTextInput] = useState('');
  
  const [result, setResult] = useState('');
  const [quickSummary, setQuickSummary] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Progress State
  const [progress, setProgress] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');

  // Refs
  const resultRef = useRef<HTMLDivElement>(null);
  const progressIntervalRef = useRef<any>(null);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Effect to scroll to result when status changes to SUCCESS
  useEffect(() => {
    if (status === LoadingState.SUCCESS && resultRef.current) {
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }, 100);
    }
  }, [status]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const resetState = () => {
    setResult('');
    setQuickSummary('');
    setImageUrl(null);
    setIsGeneratingImage(false);
    setError(null);
    setStatus(LoadingState.IDLE);
    setProgress(0);
  };

  const handleModeChange = (newMode: InputMode) => {
    setMode(newMode);
    resetState();
  };

  const handleClearInput = () => {
    setTextInput('');
    setUrl('');
  };

  const getWordCount = (text: string) => {
    return text.trim().split(/\s+/).filter(w => w.length > 0).length;
  };

  const startSimulatedProgress = () => {
    setProgress(0);
    setProgressMessage("Starting connection with Gemini...");
    
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);

    progressIntervalRef.current = setInterval(() => {
      setProgress(prev => {
        // Logarithmic slowdown
        let increment = 0;
        if (prev < 30) increment = 5;       // Fast start
        else if (prev < 60) increment = 2;  // Steady
        else if (prev < 80) increment = 1;  // Slowing down
        else if (prev < 90) increment = 0.2; // Crawling at the end
        
        const next = prev + increment;
        
        // Update messages based on progress thresholds
        if (next > 10 && next < 30) setProgressMessage("Analyzing transcript and context...");
        if (next > 30 && next < 60) setProgressMessage("Identifying key concepts (80/20)...");
        if (next > 60 && next < 80) setProgressMessage("Generating deep insights...");
        if (next > 80) setProgressMessage("Finalizing executive summary...");
        
        return next > 90 ? 90 : next; // Cap at 90% until done
      });
    }, 500);
  };

  const stopSimulatedProgress = () => {
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    setProgress(100);
    setProgressMessage("Done!");
  };

  const handleGenerateImage = async () => {
    if (!quickSummary && !result) return;
    setIsGeneratingImage(true);
    try {
        // Use summary if available, otherwise result
        const context = quickSummary || result;
        const img = await generateConceptImage(context);
        setImageUrl(img);
    } catch (err) {
        console.error("Failed to generate image", err);
        // Optional: show toast error
    } finally {
        setIsGeneratingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'url' && !url) return;
    if (mode === 'text' && !textInput) return;

    console.log("🚀 [DEBUG_APP] Starting handleSubmit...");
    
    setStatus(LoadingState.PROCESSING);
    setError(null);
    setResult('');
    setQuickSummary('');
    setImageUrl(null);
    startSimulatedProgress();

    try {
      let fullText = '';
      if (mode === 'url') {
        console.log("📡 [DEBUG_APP] Calling transcribeUrl...");
        fullText = await transcribeUrl(url);
      } else {
        console.log("📝 [DEBUG_APP] Calling analyzeTranscript...");
        fullText = await analyzeTranscript(textInput);
      }
      
      console.log("✅ [DEBUG_APP] Main analysis received. Length:", fullText.length);
      
      // FIX: Saving the result to state!
      setResult(fullText);
      
      setProgress(70); // Jump on first major step
      
      // Independent Try/Catch for summary, so it doesn't break main flow if it fails
      try {
        console.log("⚡ [DEBUG_APP] Generating Quick Summary...");
        const summary = await generateQuickSummary(fullText);
        console.log("✅ [DEBUG_APP] Quick Summary received. Length:", summary.length);
        setQuickSummary(summary);
      } catch (summaryError) {
        console.error("⚠️ [DEBUG_APP] Failed to generate quick summary:", summaryError);
        setQuickSummary("An error occurred while generating the automatic quick summary. Check console for details.");
      }
      
      stopSimulatedProgress();
      
      // Small delay to let user see 100%
      setTimeout(() => {
          console.log("🏁 [DEBUG_APP] Setting status to SUCCESS.");
          setStatus(LoadingState.SUCCESS);
      }, 500);

    } catch (err: any) {
      console.error("❌ [DEBUG_APP] CRITICAL ERROR in processing:", err);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      setStatus(LoadingState.ERROR);
      setError(err.message || "An error occurred while processing your request.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-500">
      
      <div className="fixed top-6 right-6 z-50">
        <button 
          onClick={toggleTheme}
          className="p-3 bg-white/80 dark:bg-[#121212]/80 backdrop-blur-md rounded-full shadow-lg border border-gray-200 dark:border-zinc-800 text-ink-light dark:text-ink-dark transition-all hover:scale-110 active:scale-90"
        >
          {theme === 'light' ? <Moon className="w-5 h-5 text-accent-blue" /> : <Sun className="w-5 h-5 text-yellow-400" />}
        </button>
      </div>

      <header className="w-full pt-12 pb-6 px-4 flex flex-col items-center gap-4 print:hidden">
        <div className="flex items-center gap-4 animate-fade-in-up">
          <div className="p-4 bg-white dark:bg-[#0a0a0a] rounded-[2rem] shadow-soft dark:shadow-blue-500/5 rotate-2 hover:rotate-0 transition-all duration-500 border border-gray-100 dark:border-zinc-800">
             <Sparkles className="w-7 h-7 text-accent-blue dark:text-accent-light" />
          </div>
          <h1 className="font-serif italic font-medium text-4xl sm:text-6xl text-ink-light dark:text-ink-dark tracking-tight">
            Gemini <span className="not-italic font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-indigo dark:from-accent-light dark:to-accent-blue">Transcribe</span>
          </h1>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pb-32 flex flex-col gap-12">
        
        <div className="print:hidden animate-fade-in-up">
          <div className="bg-white/70 dark:bg-[#0a0a0a]/70 backdrop-blur-2xl rounded-[2.5rem] shadow-soft dark:shadow-none border border-white dark:border-zinc-800/50 overflow-hidden ring-1 ring-black/5 dark:ring-white/5">
            
            {/* Step 1: External Tool Button */}
            <div className="w-full flex justify-center pt-6 pb-2">
              <a
                href="https://www.youtube-transcript.io"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 rounded-full shadow-sm hover:shadow-md hover:border-accent-blue/50 dark:hover:border-accent-light/50 transition-all group decoration-0"
              >
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider group-hover:text-accent-blue dark:group-hover:text-accent-light transition-colors">Step 1:</span>
                <span className="text-sm font-medium text-ink-light dark:text-ink-dark">Get External Transcript</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover:text-accent-blue dark:group-hover:text-accent-light transition-colors" />
              </a>
            </div>

            <div className="flex p-2 bg-black/5 dark:bg-white/5 m-3 rounded-[1.8rem] gap-1">
              {(['text', 'url'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => handleModeChange(m)}
                  className={`flex-1 py-3.5 text-sm font-medium rounded-[1.4rem] flex items-center justify-center gap-2 transition-all duration-500 ${
                    mode === m 
                      ? 'bg-white dark:bg-[#1a1a1a] text-accent-blue dark:text-accent-light shadow-xl scale-[1.01]' 
                      : 'text-zinc-400 hover:text-ink-light dark:hover:text-ink-dark'
                  }`}
                >
                  {m === 'text' ? <FileText className="w-4 h-4" /> : <Youtube className="w-4 h-4" />}
                  <span className="capitalize">{m === 'text' ? 'Raw Text' : 'YouTube Link'}</span>
                </button>
              ))}
            </div>

            <div className="p-8 sm:p-12">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                 
                 {/* Top Controls & Progress Area */}
                 <div className="flex flex-col gap-4 mb-2">
                     <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Button 
                          type="submit" 
                          isLoading={status === LoadingState.PROCESSING}
                          disabled={status === LoadingState.PROCESSING || (mode === 'url' ? !url : !textInput)}
                          className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-xl shadow-blue-500/20 dark:shadow-blue-500/10 hover:shadow-blue-500/40 hover:scale-105 border-0"
                        >
                          {!status || status === LoadingState.IDLE ? <Search className="w-5 h-5 mr-2 text-white" /> : null}
                          Start Analysis
                        </Button>

                        {/* Top Word Counter for Text Mode */}
                        {mode === 'text' && textInput.trim().length > 0 && (
                            <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 rounded-full shadow-sm animate-fade-in">
                                <AlignLeft className="w-4 h-4 text-accent-blue dark:text-accent-light" />
                                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                                    <strong className="text-ink-light dark:text-white mr-1">{getWordCount(textInput)}</strong> 
                                    words
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Progress Bar Area - Blue Theme */}
                    {status === LoadingState.PROCESSING && (
                        <div className="animate-fade-in px-1">
                            <div className="flex justify-between text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2">
                                <span className="flex items-center gap-2">
                                    <Loader2 className="w-3 h-3 animate-spin text-accent-blue dark:text-accent-light" />
                                    {progressMessage}
                                </span>
                                <span className="text-accent-blue dark:text-accent-light">{Math.round(progress)}%</span>
                            </div>
                            <div className="h-1 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden w-full">
                                <div 
                                    className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-blue-500 dark:to-indigo-400 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(37,99,235,0.5)]" 
                                    style={{width: `${progress}%`}}
                                />
                            </div>
                        </div>
                    )}
                 </div>

                 {mode === 'text' ? (
                  /* Updated Input Gradient Wrapper */
                  <div className="relative group p-[3px] rounded-[1.7rem] bg-gradient-to-br from-zinc-200 via-zinc-200 to-zinc-300 dark:from-zinc-800 dark:via-zinc-800 dark:to-zinc-700 focus-within:from-accent-blue focus-within:via-indigo-500 focus-within:to-blue-400 transition-all duration-500 shadow-sm focus-within:shadow-xl focus-within:shadow-blue-500/10">
                    <div className="bg-white dark:bg-[#050505] rounded-[1.5rem] overflow-hidden relative">
                        <textarea
                          placeholder="Paste your transcript here..."
                          className="w-full p-8 pb-16 h-72 md:h-[450px] bg-transparent border-0 focus:ring-0 transition-all outline-none placeholder:text-zinc-400 text-ink-light dark:text-ink-dark resize-none font-sans text-base leading-relaxed"
                          value={textInput}
                          onChange={(e) => setTextInput(e.target.value)}
                          disabled={status === LoadingState.PROCESSING}
                          autoFocus
                        />
                        <div className="absolute bottom-4 right-6 flex items-center gap-4 pointer-events-none">
                            <div className="flex items-center gap-3 animate-fade-in pointer-events-auto">
                                {textInput && (
                                    <>
                                        <button 
                                            type="button"
                                            onClick={handleClearInput}
                                            className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                                            title="Clear text"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative group p-[3px] rounded-[1.7rem] bg-gradient-to-br from-zinc-200 via-zinc-200 to-zinc-300 dark:from-zinc-800 dark:via-zinc-800 dark:to-zinc-700 focus-within:from-accent-blue focus-within:via-indigo-500 focus-within:to-blue-400 transition-all duration-500 shadow-sm focus-within:shadow-xl focus-within:shadow-blue-500/10">
                    <div className="bg-white dark:bg-[#050505] rounded-[1.5rem] relative flex items-center">
                        <div className="absolute inset-y-0 left-0 pl-8 flex items-center pointer-events-none">
                            <LinkIcon className={`w-5 h-5 transition-colors ${url ? 'text-accent-blue dark:text-accent-light' : 'text-zinc-400'}`} />
                        </div>
                        <input
                          type="url"
                          placeholder="https://youtube.com/watch?v=..."
                          className="w-full pl-16 pr-8 py-6 bg-transparent border-0 focus:ring-0 transition-all outline-none placeholder:text-zinc-400 text-ink-light dark:text-ink-dark text-lg"
                          value={url}
                          onChange={(e) => setUrl(e.target.value)}
                          disabled={status === LoadingState.PROCESSING}
                        />
                         {url && (
                             <div className="absolute right-6">
                                <button 
                                    onClick={handleClearInput}
                                    className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                                    title="Clear link"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                             </div>
                         )}
                    </div>
                  </div>
                )}

              </form>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 p-6 rounded-3xl flex items-center gap-4 border border-red-100 dark:border-red-900/30 animate-fade-in shadow-sm">
            <AlertCircle className="w-6 h-6 shrink-0" />
            <p className="font-medium">{error}</p>
          </div>
        )}

        {(result || status === LoadingState.PROCESSING) && (
            <div ref={resultRef} className="scroll-mt-12">
              <ResultDisplay 
                content={result} 
                quickSummary={quickSummary} 
                imageUrl={imageUrl}
                isGeneratingImage={isGeneratingImage}
                onGenerateImage={handleGenerateImage}
              />
            </div>
        )}

      </main>

      <footer className="py-12 text-center text-zinc-400 dark:text-zinc-600 text-sm font-serif italic print:hidden">
        <p>Curated by Gemini AI • Digital Sketchbook Edition</p>
      </footer>

      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 left-8 p-4 bg-ink-light dark:bg-zinc-800 border dark:border-zinc-700 text-paper-light dark:text-white rounded-full shadow-2xl transition-all duration-500 z-50 hover:scale-110 active:scale-95 print:hidden ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>

    </div>
  );
};

export default App;