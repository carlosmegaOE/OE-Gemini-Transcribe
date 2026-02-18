import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Check, Download, Printer, FileText, Zap, Loader2, Sparkles, Image as ImageIcon, RefreshCw } from 'lucide-react';

interface ResultDisplayProps {
  content: string;
  quickSummary?: string;
  imageUrl?: string | null;
  isGeneratingImage?: boolean;
  onGenerateImage?: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ 
  content, 
  quickSummary, 
  imageUrl,
  isGeneratingImage = false,
  onGenerateImage
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'full' | 'quick' | 'visual'>('full');

  const getDownloadFilename = (): string => {
    // 1. Try to extract title from Quick Summary (Pattern: ## [Title])
    let titleMatch = quickSummary?.match(/##\s*⚡?\s*\[?([^\]\n\r]+)\]?/);
    
    // 2. If not found, try main content (First H1 # Title)
    if (!titleMatch) {
         titleMatch = content.match(/^#\s+(.+)$/m);
    }
    
    // 3. Fallback to timestamp if nothing found
    const rawTitle = titleMatch ? titleMatch[1] : `gemini_analysis_${new Date().getTime()}`;

    // 4. Sanitize (Remove accents, special chars, emojis, replace spaces with _)
    return rawTitle
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Remove accents
        .replace(/[^\w\s-]/g, "") // Remove non-word chars (except spaces and hyphens)
        .trim()
        .replace(/\s+/g, "_") // Replace spaces with underscores
        .toLowerCase()
        .substring(0, 60); // Limit length
  };

  const handleCopy = async () => {
    let textToCopy = '';
    if (activeTab === 'full') textToCopy = content;
    else if (activeTab === 'quick') textToCopy = quickSummary || '';
    
    if (textToCopy) {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const filename = getDownloadFilename();

    if (activeTab === 'visual' && imageUrl) {
      const a = document.createElement('a');
      a.href = imageUrl;
      a.download = `${filename}_infographic.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      const textToDownload = activeTab === 'full' ? content : (quickSummary || '');
      const blob = new Blob([textToDownload], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      
      // Define suffix based on active tab
      const suffix = activeTab === 'full' ? '_deep_analysis' : '_quick_summary';
      
      a.download = `${filename}${suffix}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const ActionButtons = () => (
    <div className="flex gap-2 items-center flex-wrap justify-center sm:justify-end">
      <button onClick={() => window.print()} className="p-2.5 text-zinc-400 hover:text-accent-blue dark:hover:text-accent-light transition-colors" title="Print"><Printer className="w-5 h-5" /></button>
      <button onClick={handleDownload} className="p-2.5 text-zinc-400 hover:text-accent-blue dark:hover:text-accent-light transition-colors" title={activeTab === 'visual' ? "Download Image" : "Download .md"}><Download className="w-5 h-5" /></button>
      
      {activeTab !== 'visual' && (
        <button
          onClick={handleCopy}
          className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 shadow-sm ${
              copied ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-ink-light dark:bg-zinc-800 text-white hover:opacity-90'
          }`}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="w-full animate-fade-in-up">
      <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-soft dark:shadow-none border border-gray-100 dark:border-zinc-800 overflow-hidden print:border-none">
        
        {/* Nav Tabs & Top Actions */}
        <div className="border-b border-gray-100 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl sticky top-0 z-20 print:hidden flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 py-6 gap-6">
          
          {/* Tabs Container - Mobile: Grid 2 cols (Visual spans 2) / Desktop: Flex */}
          <div className="w-full md:w-auto">
             <div className="grid grid-cols-2 md:flex gap-2 p-1.5 bg-zinc-100/80 dark:bg-zinc-800/50 rounded-[1.5rem] md:rounded-full border border-zinc-200/50 dark:border-zinc-700/50 backdrop-blur-md">
                {[
                  { id: 'full', label: 'Full Analysis', icon: FileText },
                  { id: 'quick', label: 'Quick Summary', icon: Zap },
                  { id: 'visual', label: 'Infographic', icon: ImageIcon }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`
                      relative px-4 sm:px-6 py-2.5 text-sm font-semibold rounded-[1rem] md:rounded-full transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap
                      ${tab.id === 'visual' ? 'col-span-2 md:col-span-1' : 'col-span-1'}
                      ${activeTab === tab.id 
                        ? 'bg-white dark:bg-zinc-700 text-accent-blue dark:text-white shadow-md shadow-zinc-200/50 dark:shadow-none ring-1 ring-black/5 dark:ring-white/10' 
                        : 'text-zinc-500 hover:text-ink-light dark:hover:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5'}
                    `}
                  >
                    <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-accent-blue dark:text-accent-light' : 'opacity-70'}`} />
                    {tab.label}
                  </button>
                ))}
             </div>
          </div>

          {/* Right Actions */}
          <div className="w-full md:w-auto flex justify-center md:justify-end">
            <ActionButtons />
          </div>
        </div>

        {/* Content Viewport */}
        <div className="p-8 sm:p-16 bg-white dark:bg-zinc-900 min-h-[400px]">
          {/* TAB: FULL ANALYSIS */}
          {activeTab === 'full' && (
             !content ? (
                <div className="flex flex-col items-center justify-center h-64 gap-6 text-zinc-300 dark:text-zinc-700">
                    <Loader2 className="w-10 h-10 animate-spin text-accent-blue dark:text-accent-light" />
                    <p className="font-serif italic">Processing narrative...</p>
                </div>
             ) : (
                <article className="animate-fade-in">
                  <div className="prose prose-lg dark:prose-invert max-w-none 
                      prose-headings:font-serif prose-headings:font-medium prose-headings:text-ink-light dark:prose-headings:text-ink-dark
                      prose-h1:text-5xl prose-h1:mb-16 prose-h1:italic prose-h1:tracking-tight
                      prose-h2:text-3xl prose-h2:mt-20 prose-h2:mb-8 prose-h2:border-b dark:prose-h2:border-zinc-800 prose-h2:pb-4
                      prose-p:text-zinc-600 dark:prose-p:text-zinc-400 prose-p:leading-9 prose-p:font-light
                      prose-strong:text-ink-light dark:prose-strong:text-white prose-strong:bg-blue-50 dark:prose-strong:bg-blue-900/30 prose-strong:px-1.5 prose-strong:rounded
                      prose-blockquote:border-l-4 prose-blockquote:border-accent-blue dark:prose-blockquote:border-accent-light prose-blockquote:bg-blue-50/50 dark:prose-blockquote:bg-blue-900/10 prose-blockquote:py-4 prose-blockquote:rounded-r-2xl
                      prose-hr:border-zinc-100 dark:prose-hr:border-zinc-800 prose-hr:my-20
                  ">
                    <ReactMarkdown>{content}</ReactMarkdown>
                  </div>
                </article>
             )
          )}

          {/* TAB: QUICK SUMMARY */}
          {activeTab === 'quick' && (
            <div className="animate-fade-in">
              {quickSummary ? (
                 <article className="prose prose-lg dark:prose-invert max-w-none bg-blue-50 dark:bg-blue-900/10 rounded-[2rem] p-8 sm:p-12 border border-blue-100 dark:border-blue-900/20">
                   <div className="flex items-center gap-3 mb-10 text-accent-blue dark:text-accent-light">
                      <Sparkles className="w-5 h-5 animate-pulse-slow" />
                      <span className="uppercase tracking-[0.3em] text-xs font-bold">Executive Insights</span>
                   </div>
                   <ReactMarkdown>{quickSummary}</ReactMarkdown>
                 </article>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 gap-6">
                  <div className="w-full max-w-md space-y-4">
                     <div className="h-4 bg-zinc-100 dark:bg-zinc-800 rounded-full w-3/4 shimmer-bg"></div>
                     <div className="h-4 bg-zinc-100 dark:bg-zinc-800 rounded-full w-full shimmer-bg"></div>
                     <div className="h-4 bg-zinc-100 dark:bg-zinc-800 rounded-full w-2/3 shimmer-bg"></div>
                  </div>
                  <p className="text-zinc-400 text-sm font-medium animate-pulse tracking-widest">SYNTHESIZING...</p>
                </div>
              )}
            </div>
          )}

          {/* TAB: VISUALIZATION */}
          {activeTab === 'visual' && (
             <div className="animate-fade-in flex flex-col items-center justify-center min-h-[400px]">
                {imageUrl ? (
                    <div className="relative group">
                        <img 
                            src={imageUrl} 
                            alt="AI Generated Concept Visual" 
                            className="rounded-xl shadow-2xl border border-zinc-200 dark:border-zinc-700 max-h-[600px] object-contain bg-white"
                        />
                         <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-4 backdrop-blur-sm">
                             <button onClick={handleDownload} className="p-3 bg-white rounded-full text-black hover:scale-110 transition-transform">
                                 <Download className="w-6 h-6" />
                             </button>
                         </div>
                    </div>
                ) : isGeneratingImage ? (
                    <div className="flex flex-col items-center gap-4 text-accent-blue dark:text-accent-light">
                         <div className="relative">
                            <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full animate-pulse"></div>
                            <Loader2 className="w-12 h-12 animate-spin relative" />
                         </div>
                         <p className="font-serif italic text-lg text-ink-light dark:text-ink-dark">Generating Visual Infographic...</p>
                    </div>
                ) : (
                    <div className="text-center max-w-md space-y-6">
                        <div className="mx-auto w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400">
                             <ImageIcon className="w-8 h-8" />
                        </div>
                        <div className="space-y-2">
                             <h3 className="text-xl font-serif font-medium text-ink-light dark:text-ink-dark">Conceptual Visualization</h3>
                             <p className="text-zinc-500 font-light">Generate a modern visual representation (Design Thinking/Infographic style) based on key concepts.</p>
                        </div>
                        <button 
                             onClick={onGenerateImage}
                             className="px-8 py-3 bg-ink-light dark:bg-zinc-800 dark:text-white dark:border dark:border-zinc-700 text-white rounded-full font-medium hover:scale-105 active:scale-95 transition-all shadow-lg flex items-center gap-2 mx-auto"
                        >
                             <Sparkles className="w-4 h-4 text-yellow-400" />
                             Generate Infographic
                        </button>
                    </div>
                )}
             </div>
          )}
        </div>

        {/* Bottom Footer Actions */}
        <div className="border-t border-gray-100 dark:border-zinc-800 p-6 flex justify-end print:hidden">
           <ActionButtons />
        </div>
      </div>
    </div>
  );
};