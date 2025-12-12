import React, { useState } from 'react';
import { PhotoUploader } from './components/PhotoUploader';
import { HeartLoader } from './components/HeartLoader';
import { generateLoveImage } from './services/geminiService';

const App: React.FC = () => {
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [wifePhoto, setWifePhoto] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!userPhoto || !wifePhoto) {
      setError("Please upload both photos to continue.");
      return;
    }
    
    setLoading(true);
    setError(null);
    setResultImage(null);

    try {
      const generatedImage = await generateLoveImage(userPhoto, wifePhoto);
      setResultImage(generatedImage);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setUserPhoto(null);
    setWifePhoto(null);
    setResultImage(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-love-50 via-white to-love-100 flex flex-col font-sans">
      {/* Header */}
      <header className="py-6 px-4 flex flex-col items-center justify-center bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-2 text-love-600">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
          </svg>
          <h1 className="text-3xl font-serif font-bold tracking-tight">Love</h1>
        </div>
        <p className="text-love-800/80 text-sm mt-1 font-medium">Reimagine your togetherness</p>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-6 md:p-12 flex flex-col items-center">
        
        {/* Error Message */}
        {error && (
          <div className="w-full max-w-lg mb-8 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg relative text-center shadow-sm" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {/* Upload Section (Hidden if Result is shown) */}
        {!resultImage && !loading && (
          <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
             <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-10 justify-items-center">
                  <PhotoUploader 
                    id="user-photo" 
                    label="Your Photo" 
                    imagePreview={userPhoto} 
                    onImageSelect={(base64) => setUserPhoto(base64)} 
                  />
                  <PhotoUploader 
                    id="wife-photo" 
                    label="Partner's Photo" 
                    imagePreview={wifePhoto} 
                    onImageSelect={(base64) => setWifePhoto(base64)} 
                  />
                </div>

                <div className="text-center">
                  <button
                    onClick={handleGenerate}
                    disabled={!userPhoto || !wifePhoto}
                    className={`
                      group relative overflow-hidden rounded-full px-12 py-4 text-white font-bold text-lg shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95
                      ${(!userPhoto || !wifePhoto) ? 'bg-gray-300 cursor-not-allowed shadow-none' : 'bg-gradient-to-r from-love-400 to-love-600 hover:shadow-love-300/50'}
                    `}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                       Generate Love
                       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 group-hover:animate-pulse">
                        <path d="M9.653 16.915l-.005-.003-.019-.01a20.759 20.759 0 01-1.16-1.106 19.662 19.662 0 01-2.063-2.585C5.086 11.758 4.25 10.155 4.25 8.75c0-1.872 1.258-3.5 3.018-3.5.787 0 1.52.28 2.083.754.564-.474 1.296-.754 2.083-.754 1.76 0 3.018 1.628 3.018 3.5 0 1.405-.836 3.008-2.155 4.46a19.66 19.66 0 01-2.063 2.585 20.767 20.767 0 01-1.161 1.106l-.018.01-.005.003a.75.75 0 01-.736 0z" />
                      </svg>
                    </span>
                    {userPhoto && wifePhoto && (
                      <div className="absolute inset-0 h-full w-full scale-0 rounded-full transition-all duration-300 group-hover:scale-100 group-hover:bg-love-500/20"></div>
                    )}
                  </button>
                  <p className="mt-4 text-love-800/60 text-sm">Powered by Nano Banana</p>
                </div>
             </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center min-h-[400px]">
             <HeartLoader />
          </div>
        )}

        {/* Result Section */}
        {resultImage && (
          <div className="w-full flex flex-col items-center animate-in zoom-in-95 duration-700">
            <div className="bg-white p-4 rounded-3xl shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500 max-w-2xl w-full">
               <div className="relative aspect-[3/4] or aspect-square w-full rounded-xl overflow-hidden bg-love-50">
                 <img src={resultImage} alt="Generated Love" className="w-full h-full object-cover" />
               </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
               <a 
                 href={resultImage} 
                 download="our-love.png" 
                 className="flex items-center justify-center gap-2 px-8 py-3 bg-slate-800 text-white rounded-full font-medium hover:bg-slate-900 transition-colors shadow-lg hover:shadow-xl"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                 Download Photo
               </a>
               <button 
                 onClick={reset}
                 className="flex items-center justify-center gap-2 px-8 py-3 bg-white text-love-600 border border-love-200 rounded-full font-medium hover:bg-love-50 transition-colors shadow-sm hover:shadow-md"
               >
                 Create Another
               </button>
            </div>
          </div>
        )}

      </main>

      <footer className="py-6 text-center text-love-800/40 text-xs">
        <p>&copy; {new Date().getFullYear()} Love App. All happiness reserved.</p>
      </footer>
    </div>
  );
};

export default App;