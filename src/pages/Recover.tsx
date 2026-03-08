import { useState, useRef, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Search, Download, RefreshCw, AlertCircle, CheckCircle2, Cpu } from 'lucide-react';
import { recoverImage } from '../utils/steganography';

export default function Recover() {
  const [stegoImage, setStegoImage] = useState<File | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setStegoImage(file);
      setError(null);
      setResultUrl(null);
    }
  };

  const handleRecover = async () => {
    if (!stegoImage) {
      setError("Please upload a stego image.");
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      const url = await recoverImage(stegoImage);
      setResultUrl(url);
    } catch (err) {
      setError("Could not extract any hidden image. Make sure this is a valid stego file.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setStegoImage(null);
    setResultUrl(null);
    setError(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-white">Recover Secret Image</h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Upload a stego image that contains hidden data. Our StegWithUS extraction engine will scan the pixel layers and reconstruct the original secret image.
        </p>
      </div>

      <div className="max-w-2xl mx-auto w-full">
        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">Upload Stego Image</label>
          <div 
            onClick={() => inputRef.current?.click()}
            className={`relative aspect-video rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center gap-4 overflow-hidden
              ${stegoImage ? 'border-accent bg-accent/5' : 'border-white/10 hover:border-accent/50 hover:bg-white/5'}`}
          >
            {stegoImage ? (
              <img src={URL.createObjectURL(stegoImage)} className="absolute inset-0 w-full h-full object-cover opacity-50" alt="Stego" />
            ) : null}
            <div className="relative z-10 flex flex-col items-center gap-2">
              <Upload className={`w-8 h-8 ${stegoImage ? 'text-accent' : 'text-slate-500'}`} />
              <span className="text-sm font-medium text-slate-400">
                {stegoImage ? stegoImage.name : 'Click to upload stego image'}
              </span>
            </div>
            <input type="file" ref={inputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6">
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2 text-red-400 bg-red-400/10 px-4 py-2 rounded-lg border border-red-400/20"
            >
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm font-medium">{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {!resultUrl ? (
          <button
            onClick={handleRecover}
            disabled={isProcessing || !stegoImage}
            className="btn-primary flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                AI Extracting...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Recover Secret
              </>
            )}
          </button>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full space-y-8"
          >
            <div className="glass-card p-8 flex flex-col items-center gap-6">
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
                <span className="text-xl font-bold">Secret Image Recovered</span>
              </div>
              
              <div className="relative max-w-md w-full aspect-square rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                <img src={resultUrl} className="w-full h-full object-contain bg-navy-900" alt="Recovered" />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={resultUrl} 
                  download="recovered_secret.png"
                  className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <Download className="w-5 h-5" />
                  Download Secret
                </a>
                <button 
                  onClick={reset}
                  className="btn-secondary flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <RefreshCw className="w-5 h-5" />
                  Start Over
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
