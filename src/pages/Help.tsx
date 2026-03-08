import { motion } from 'motion/react';
import { Shield, HelpCircle, Eye, Search, Info, CheckCircle2, Cpu, Lock, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Help() {
  const steps = [
    {
      title: "What is StegWithUS?",
      description: "StegWithUS is a next-generation steganography platform. Unlike traditional methods that use simple bit-shifting, our platform leverages AI-inspired pixel mapping to hide images within images with extreme precision and security.",
      icon: Info
    },
    {
      title: "How to Hide an Image",
      description: "Go to the 'Hide' page. Upload a 'Cover Image' (the one that will be visible) and a 'Secret Image' (the one you want to hide). Click 'Hide Secret Image'. Our engine will process the images and provide a downloadable 'Stego Image' that looks identical to your cover image.",
      icon: EyeOff
    },
    {
      title: "How to Recover an Image",
      description: "Go to the 'Recover' page. Upload the 'Stego Image' you generated earlier. Click 'Recover Secret'. Our AI extraction engine will analyze the pixel variances and reconstruct the original secret image for you to download.",
      icon: Eye
    }
  ];

  const faqs = [
    {
      q: "Is it really undetectable?",
      a: "Yes. To the naked eye and most standard statistical analysis tools, the stego image appears identical to the original cover image. The changes are distributed across the least significant bits of the color channels."
    },
    {
      q: "Are my images uploaded to a server?",
      a: "No. For maximum security, all processing happens directly in your browser. Your images never leave your device, ensuring total privacy."
    },
    {
      q: "What image formats are supported?",
      a: "We support all common web formats including PNG, JPEG, and WebP. However, we recommend using PNG for the stego image to avoid compression artifacts that could destroy the hidden data."
    },
    {
      q: "Is my identity tracked?",
      a: "No. StegWithUS is built on a zero-knowledge architecture. We do not collect names, emails, or social media identities. No one knows who is who on this platform."
    },
    {
      q: "How does the AI model work?",
      a: "Our specialized AI model analyzes the visual structure of your cover image to find the most secure pixel locations for data distribution, ensuring the hidden image is mathematically and visually undetectable."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-20">
      <div className="text-center space-y-4 px-4">
        <h1 className="text-3xl sm:text-4xl font-black text-white">Help Center</h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          Everything you need to know about using StegWithUS for secure image steganography.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:gap-8">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-6 sm:p-8 flex flex-col md:flex-row gap-6 sm:gap-8 items-center md:items-start text-center md:text-left"
          >
            <div className="w-16 h-16 sm:w-16 sm:h-16 bg-accent/10 rounded-2xl flex items-center justify-center shrink-0">
              <step.icon className="w-8 h-8 sm:w-8 sm:h-8 text-accent" />
            </div>
            <div className="space-y-2 sm:space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-white">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed text-base sm:text-lg">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="space-y-8 sm:space-y-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {faqs.map((faq, idx) => (
            <div key={idx} className="space-y-2 sm:space-y-3 px-4 sm:px-0">
              <h4 className="text-base sm:text-lg font-bold text-accent flex items-start gap-2">
                <HelpCircle className="w-5 h-5 shrink-0 mt-1" />
                {faq.q}
              </h4>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-8 sm:p-12 text-center space-y-6 bg-accent/5 border-accent/20 mx-4 sm:mx-0">
        <div className="w-20 h-20 sm:w-20 sm:h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
          <Lock className="w-10 h-10 sm:w-10 sm:h-10 text-accent" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Ready to secure your data?</h2>
        <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
          Start using our AI-powered steganography tools today. It's free, secure, and entirely private.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/hide" className="w-full sm:w-auto">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center justify-center gap-2 w-full"
            >
              <EyeOff className="w-5 h-5" />
              Hide Image
            </motion.button>
          </Link>
          <Link to="/recover" className="w-full sm:w-auto">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline flex items-center justify-center gap-2 w-full"
            >
              <Eye className="w-5 h-5" />
              Recover Image
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  );
}
