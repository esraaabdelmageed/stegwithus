import { motion } from 'motion/react';
import { Shield, Lock, Zap, Cpu, ArrowRight, Eye, EyeOff, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const features = [
    {
      title: "What is steganography?",
      description: "The practice of concealing a file, message, image, or video within another file, message, image, or video.",
      icon: Shield
    },
    {
      title: "Absolute Anonymity",
      description: "No one knows who is who. We do not collect data, social profiles, or identities. Your privacy is absolute.",
      icon: Lock
    },
    {
      title: "Very Secure",
      description: "Our platform uses multi-layered encryption and AI-driven pixel distribution to ensure your data remains invisible.",
      icon: Zap
    },
    {
      title: "AI Model Integration",
      description: "Hiding and recovery processes are powered by a specialized AI model for maximum robustness and security.",
      icon: Cpu
    }
  ];

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative pt-20 sm:pt-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 sm:w-300 h-100 sm:h-200 bg-accent/10 blur-[100px] sm:blur-[150px] rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 sm:space-y-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-block p-6 sm:p-8 bg-accent rounded-[30px] sm:rounded-[40px] shadow-[0_0_40px_rgba(0,163,255,0.2)] sm:shadow-[0_0_60px_rgba(0,163,255,0.3)]"
          >
            <Shield className="w-16 h-16 sm:w-24 sm:h-24 text-white fill-white/10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4 sm:space-y-6"
          >
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-bold tracking-tight text-white">
              StegWithUS
            </h1>
            
            <div className="space-y-2 px-4 sm:px-0">
              <p className="text-lg sm:text-2xl md:text-3xl text-slate-100 font-medium leading-tight">
                Hide secret images inside other images. <br className="hidden sm:block" /> Recover them anytime.
              </p>
              <p className="text-base sm:text-xl md:text-2xl text-accent font-medium">
                Simple, secure, and powered by AI technology.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Action Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <motion.div 
            whileHover={{ y: -8 }}
            className="glass-card p-6 sm:p-10 space-y-6 sm:space-y-8 group relative overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-accent rounded-2xl flex items-center justify-center shadow-lg shadow-accent/20 shrink-0">
                <EyeOff className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <div className="space-y-1 sm:space-y-2">
                <h3 className="text-2xl sm:text-3xl font-bold text-white">Hide Image</h3>
                <p className="text-slate-400 text-base sm:text-lg">Conceal a secret image inside another image</p>
              </div>
            </div>
            
            <Link to="/hide" className="block">
              <div className="bg-navy-950/50 border border-white/5 rounded-2xl p-4 sm:p-6 flex items-center gap-4 hover:bg-navy-950 transition-colors group/inner">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                  <ImageIcon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-slate-300 text-sm sm:text-base font-medium">Upload two images: a cover and a secret</span>
              </div>
            </Link>
          </motion.div>

          <motion.div 
            whileHover={{ y: -8 }}
            className="glass-card p-6 sm:p-10 space-y-6 sm:space-y-8 group relative overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-accent rounded-2xl flex items-center justify-center shadow-lg shadow-accent/20 shrink-0">
                <Eye className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <div className="space-y-1 sm:space-y-2">
                <h3 className="text-2xl sm:text-3xl font-bold text-white">Recover Image</h3>
                <p className="text-slate-400 text-base sm:text-lg">Extract the hidden image from a protected image</p>
              </div>
            </div>
            
            <Link to="/recover" className="block">
              <div className="bg-navy-950/50 border border-white/5 rounded-2xl p-4 sm:p-6 flex items-center gap-4 hover:bg-navy-950 transition-colors group/inner">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                  <ImageIcon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-slate-300 text-sm sm:text-base font-medium">Upload your protected image</span>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-4"
            >
              <div className="w-12 h-12 bg-navy-900 rounded-xl flex items-center justify-center border border-white/5">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h4 className="text-lg font-bold text-white">{feature.title}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
