import React, { useState } from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import { generatePhotoGuide, generatePoseImage } from './services/geminiService';
import { LoadingState } from './types';

const App: React.FC = () => {
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [isImageLoading, setIsImageLoading] = useState<boolean>(false);
  const [resultContent, setResultContent] = useState<string>('');
  const [resultImage, setResultImage] = useState<string>('');
  const [currentObstacle, setCurrentObstacle] = useState<string>('');

  const handleGenerate = async (obstacle: string, style: string, difficulty: string) => {
    setLoadingState(LoadingState.LOADING);
    setIsImageLoading(true);
    setCurrentObstacle(obstacle);
    setResultContent('');
    setResultImage('');

    try {
      // Start both requests in parallel
      const textPromise = generatePhotoGuide({ obstacle, style, difficulty });
      const imagePromise = generatePoseImage(obstacle, style, difficulty);

      // Wait for text first to display content immediately
      const textResult = await textPromise;
      setResultContent(textResult);
      setLoadingState(LoadingState.SUCCESS);

      // Continue waiting for image
      try {
        const imageResult = await imagePromise;
        if (imageResult) {
          setResultImage(imageResult);
        }
      } catch (imgError) {
        console.error("Image generation failed independently:", imgError);
      } finally {
        setIsImageLoading(false);
      }

    } catch (error) {
      console.error(error);
      setLoadingState(LoadingState.ERROR);
      setResultContent("抱歉，生成失败。请检查网络连接或API密钥，然后重试。");
      setIsImageLoading(false);
    }
  };

  const handleExport = async () => {
    if (!resultContent) return;

    const element = document.getElementById('result-card');
    if (!element) return;

    try {
      // Use html2canvas to capture the visual card
      // @ts-ignore
      const html2canvas = (window as any).html2canvas;
      
      if (!html2canvas) {
        console.error("html2canvas library not loaded");
        alert("Image export is initializing, please try again in a moment.");
        return;
      }

      const canvas = await html2canvas(element, {
        scale: 2, // Higher quality
        backgroundColor: '#050505', // Ensure background is correct (not transparent)
        useCORS: true, // Handle cross-origin images (like the base64 generated one)
        logging: false,
        allowTaint: true
      });

      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      const filename = `Spartan_Guide_${currentObstacle.replace(/[^a-zA-Z0-9]/g, '_')}.png`;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Could not export image. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-warrior-theme font-sans text-spartan-platinum selection:bg-spartan-rose selection:text-spartan-dark">
      <Header 
        onExport={handleExport} 
        canExport={loadingState === LoadingState.SUCCESS && !!resultContent} 
      />

      <main className="flex-grow container mx-auto px-4 py-12 flex flex-col items-center gap-12 relative z-10">
        
        {/* Fluid Background Gradients */}
        <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-spartan-berry/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse-slow"></div>
        <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-spartan-rose/5 rounded-full blur-[100px] pointer-events-none mix-blend-screen"></div>

        {/* Hero Section */}
        {loadingState === LoadingState.IDLE && (
          <div className="text-center max-w-4xl mb-2 animate-float pt-10">
            <div className="inline-flex items-center justify-center px-6 py-2 rounded-full glass-button mb-8 border border-spartan-rose/20 hover:border-spartan-rose/40 transition-colors">
                <span className="w-1.5 h-1.5 bg-spartan-accent rounded-full mr-3 animate-pulse"></span>
                <span className="text-xs font-bold tracking-[0.25em] text-spartan-rose uppercase">
                  AI Stylist for Spartan Women
                </span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight font-serif tracking-tight mb-6 drop-shadow-2xl">
              Capture Your <br />
              <span className="text-gradient-rose italic">Warrior Spirit</span>
            </h2>
            <p className="text-spartan-gray text-sm md:text-base font-light tracking-wide max-w-xl mx-auto leading-relaxed px-4">
              Strength is beautiful. Let AI curate your perfect pose and angle for every obstacle on the course.
            </p>
          </div>
        )}

        <div className="w-full flex justify-center z-10">
          <InputForm onSubmit={handleGenerate} isLoading={loadingState === LoadingState.LOADING} />
        </div>

        {loadingState === LoadingState.ERROR && (
          <div className="w-full max-w-2xl bg-red-900/20 border border-red-500/30 backdrop-blur-md text-red-100 px-8 py-6 rounded-2xl text-center shadow-glow-rose">
            <p className="font-medium tracking-wide">{resultContent}</p>
          </div>
        )}

        {resultContent && loadingState === LoadingState.SUCCESS && (
          <ResultDisplay 
            content={resultContent} 
            imageUrl={resultImage} 
            obstacleName={currentObstacle} 
            isImageLoading={isImageLoading}
          />
        )}
      </main>

      <footer className="py-12 text-center relative z-10 mt-auto">
        <div className="flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-spartan-rose/50 to-transparent"></div>
            <p className="text-[0.65rem] text-gray-500 font-mono tracking-[0.25em] uppercase mt-4 opacity-70">
            &copy; {new Date().getFullYear()} WARRIOR AURA. EST. SPARTA.
            </p>
        </div>
      </footer>
    </div>
  );
};

export default App;