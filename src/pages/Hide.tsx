import { useState, useRef, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Eye, Download, RefreshCw, AlertCircle, CheckCircle2, Cpu } from 'lucide-react';
import { hideImage } from '../utils/steganography';

export default function Hide() {
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [secretImage, setSecretImage] = useState<File | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const coverInputRef = useRef<HTMLInputElement>(null);
  const secretInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>, type: 'cover' | 'secret') => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === 'cover') setCoverImage(file);
      else setSecretImage(file);
      setError(null);
    }
  };

  const handleHide = async () => {
    if (!coverImage || !secretImage) {
      setError("Please upload both cover and secret images.");
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      const url = await hideImage(coverImage, secretImage);
      setResultUrl(url);
    } catch (err) {
      setError("An error occurred during the encoding process.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setCoverImage(null);
    setSecretImage(null);
    setResultUrl(null);
    setError(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-white">Hide Secret Image</h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Upload a cover image and the image you want to hide. Our StegWithUS engine will embed the secret data within the pixels of the cover image.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Cover Image Upload */}
        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">1. Cover Image (The Host)</label>
          <div 
            onClick={() => coverInputRef.current?.click()}
            className={`relative aspect-video rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center gap-4 overflow-hidden
              ${coverImage ? 'border-accent bg-accent/5' : 'border-white/10 hover:border-accent/50 hover:bg-white/5'}`}
          >
            {coverImage ? (
              <img src={URL.createObjectURL(coverImage)} className="absolute inset-0 w-full h-full object-cover opacity-50" alt="Cover" />
            ) : null}
            <div className="relative z-10 flex flex-col items-center gap-2">
              <Upload className={`w-8 h-8 ${coverImage ? 'text-accent' : 'text-slate-500'}`} />
              <span className="text-sm font-medium text-slate-400">
                {coverImage ? coverImage.name : 'Click to upload cover image'}
              </span>
            </div>
            <input type="file" ref={coverInputRef} onChange={(e) => handleFileChange(e, 'cover')} accept="image/*" className="hidden" />
          </div>
        </div>

        {/* Secret Image Upload */}
        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">2. Secret Image (To Hide)</label>
          <div 
            onClick={() => secretInputRef.current?.click()}
            className={`relative aspect-video rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center gap-4 overflow-hidden
              ${secretImage ? 'border-accent bg-accent/5' : 'border-white/10 hover:border-accent/50 hover:bg-white/5'}`}
          >
            {secretImage ? (
              <img src={URL.createObjectURL(secretImage)} className="absolute inset-0 w-full h-full object-cover opacity-50" alt="Secret" />
            ) : null}
            <div className="relative z-10 flex flex-col items-center gap-2">
              <Eye className={`w-8 h-8 ${secretImage ? 'text-accent' : 'text-slate-500'}`} />
              <span className="text-sm font-medium text-slate-400">
                {secretImage ? secretImage.name : 'Click to upload secret image'}
              </span>
            </div>
            <input type="file" ref={secretInputRef} onChange={(e) => handleFileChange(e, 'secret')} accept="image/*" className="hidden" />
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
            onClick={handleHide}
            disabled={isProcessing || !coverImage || !secretImage}
            className="btn-primary flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                AI Encoding...
              </>
            ) : (
              <>
                <Cpu className="w-5 h-5" />
                Hide Secret Image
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
                <span className="text-xl font-bold">Stego Image Generated Successfully</span>
              </div>
              
              <div className="relative max-w-md w-full aspect-square rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                <img src={resultUrl} className="w-full h-full object-contain bg-navy-900" alt="Result" />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={resultUrl} 
                  download="stego_image.png"
                  className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <Download className="w-5 h-5" />
                  Download Result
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
