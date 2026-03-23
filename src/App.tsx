/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState, type FormEvent, type ReactNode} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import { 
  X, 
  Minus, 
  Square, 
  User, 
  FileText,
  Monitor, 
  Cpu, 
  AlertTriangle,
} from 'lucide-react';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCreditsOpen, setIsCreditsOpen] = useState(false);
  const [step, setStep] = useState<'form' | 'generating' | 'result'>('form');
  const [biodata, setBiodata] = useState({
    name: '',
    birthPlace: '',
    birthDate: '',
    bloodType: '',
    age: ''
  });
  const [predictionImage, setPredictionImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRunApp = () => {
    setIsOpen(true);
    setStep('form');
  };

  const handleOpenCredits = () => {
    setIsCreditsOpen(true);
  };

  const DEATH_SCENARIOS = [
    "https://images.unsplash.com/photo-1483982258113-b72862e6cff6?q=80&w=1470&auto=format&fit=crop", // Misty forest
    "https://images.unsplash.com/photo-1475776408506-9a5371e7a068?q=80&w=1516&auto=format&fit=crop", // Erupting volcano
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1000&auto=format&fit=crop", // Woods
    "https://images.unsplash.com/photo-1621451787112-888885307a8c?q=80&w=1470&auto=format&fit=crop", // Stormy sea
    "https://images.unsplash.com/photo-1658227658336-f7354bc5a568?q=80&w=1470&auto=format&fit=crop", // Hospital
    "https://images.unsplash.com/photo-1496307653780-42ee777d4833?q=80&w=1000&auto=format&fit=crop", // Tall building
    "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1000&auto=format&fit=crop", // Clown
  ];

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    setStep('generating');
    setError(null);

    // 10% chance of failure
    const isFailure = Math.random() < 0.1;

    setTimeout(() => {
      if (isFailure) {
        setError("DATA CORRUPTION: Failed to synchronize biodata with destiny line. Please try again.");
        setStep('form');
        return;
      }

      // Pick a random image from the library
      const randomIndex = Math.floor(Math.random() * DEATH_SCENARIOS.length);
      setPredictionImage(DEATH_SCENARIOS[randomIndex]);
      setStep('result');
    }, 3000); // Simulate processing time
  };

  return (
    <div className="min-h-screen bg-[#004e98] bg-[url('https://static.wikitide.net/windowswallpaperwiki/7/7b/Img0_%28Windows_8%29.jpg')] bg-cover bg-center flex flex-col overflow-hidden font-sans">
      {/* Desktop Icons */}
      <div className="flex-1 p-6 flex flex-col gap-8 items-start">
        <DesktopIcon 
          icon={<FileText className="text-gray-200" size={48} />} 
          label="yourself.exe" 
          onClick={handleRunApp}
          highlight
        />
      </div>

      {/* Credits Window */}
      <AnimatePresence>
        {isCreditsOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 m-auto w-95 h-fit max-h-[80vh] bg-white shadow-2xl flex flex-col border border-gray-400 z-50 overflow-hidden"
          >
            {/* Title Bar */}
            <div className="h-8 bg-white flex items-center justify-between px-2 border-b border-gray-300">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-gray-400">©</span>
                <span className="text-xs font-medium text-gray-700">Credits</span>
              </div>
              <button 
                onClick={() => setIsCreditsOpen(false)}
                className="h-full w-10 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors text-black"
              >
                <X size={14} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 bg-gray-50 font-sans text-xs text-gray-800 space-y-4">
              <div className="text-center">
                <h2 className="text-lg font-bold text-gray-900">Simulator SCP-010-ID</h2>
                <span className="text-gray-900"><i>"Apa Yang Kau Lihat?"</i></span>
              </div>

              <div className="space-y-4 border-t border-gray-200 pt-4">
                <p className="leading-relaxed">
                  Situs web ini dikembangkan oleh 
                  <a 
                    href="https://github.com/aaron-jeh" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-bold text-blue-600 hover:underline mx-1"
                  >
                    Aaron Jeh ❄️
                  </a> 
                  dengan bantuan AI <i>Gemini 3 Flash Preview</i> dan sangat terinspirasi oleh artikel 
                  <a 
                    href="http://scp-id.wikidot.com/scp-010-id" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-bold text-blue-600 hover:underline mx-1"
                  >
                    "SCP-010-ID - Apa Yang Kau Lihat?"
                  </a> 
                  karya <strong>nahyesq</strong> dari 
                  <a 
                    href="http://scp-id.wikidot.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline mx-1"
                  >
                    Yayasan SCP cabang Indonesia
                  </a>.
                </p>
                <p className="leading-relaxed">
                  Artikel tersebut berada di bawah lisensi 
                  <a 
                    href="https://creativecommons.org/licenses/by-sa/3.0/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline mx-1"
                  >
                    CC BY-SA 3.0
                  </a>, maka dari itu situs ini ada di bawah lisensi yang sama.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="fixed inset-0 m-auto w-full max-w-lg h-[450px] bg-[#f0f0f0] border border-[#707070] shadow-2xl flex flex-col rounded-t-lg overflow-hidden"
            style={{ 
              boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.8)' 
            }}
          >
            {/* 2013-style Window Header */}
            <div className="h-10 bg-linear-to-b from-[#ebebeb] to-[#cfcfcf] border-b border-[#a0a0a0] flex items-center justify-between px-3 select-none">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-[#444]" />
                <span className="text-sm font-medium text-[#333] tracking-tight">yourself.exe</span>
              </div>
              <div className="flex items-center gap-1">
                <WindowButton icon={<Minus size={14} />} />
                <WindowButton icon={<Square size={12} />} />
                <WindowButton icon={<X size={14} />} color="bg-red-500 hover:bg-red-600 text-white" onClick={() => setIsOpen(false)} />
              </div>
            </div>

            {/* App Content */}
            <div className="flex-1 flex flex-col bg-white overflow-hidden">
              {step === 'form' && (
                <div className="p-6 flex flex-col h-full overflow-y-auto">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-2 bg-blue-100 rounded-full text-blue-600">
                      <User size={24} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-gray-800">Register your identity</h2>
                      <p className="text-[10px] text-gray-500">Witness the very last scene of your life.</p>
                    </div>
                  </div>

                  {error && (
                    <div className="mb-4 p-3 bg-red-100 border border-red-200 text-red-700 text-xs rounded flex items-center gap-2">
                      <AlertTriangle size={16} />
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleFormSubmit} className="grid grid-cols-2 gap-4 flex-1">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-gray-600">Full Name</label>
                      <input 
                        required
                        type="text" 
                        value={biodata.name}
                        onChange={e => setBiodata({...biodata, name: e.target.value})}
                        className="w-full border border-gray-300 p-2 rounded text-sm text-black focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-gray-600">Age</label>
                      <input 
                        required
                        type="number" 
                        value={biodata.age}
                        onChange={e => setBiodata({...biodata, age: e.target.value})}
                        className="w-full border border-gray-300 p-2 rounded text-sm text-black focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-gray-600">Place of Birth</label>
                      <input 
                        required
                        type="text" 
                        value={biodata.birthPlace}
                        onChange={e => setBiodata({...biodata, birthPlace: e.target.value})}
                        className="w-full border border-gray-300 p-2 rounded text-sm text-black focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-gray-600">Date of Birth</label>
                      <input 
                        required
                        type="date" 
                        value={biodata.birthDate}
                        onChange={e => setBiodata({...biodata, birthDate: e.target.value})}
                        className="w-full border border-gray-300 p-2 rounded text-sm text-black focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-gray-600">Blood Type</label>
                      <select 
                        required
                        value={biodata.bloodType}
                        onChange={e => setBiodata({...biodata, bloodType: e.target.value})}
                        className="w-full border border-gray-300 p-2 rounded text-sm text-black focus:ring-2 focus:ring-blue-500 outline-none"
                      >
                        <option value="">Choose...</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="AB">AB</option>
                        <option value="O">O</option>
                      </select>
                    </div>
                    <div className="space-y-1 justify-end"><br></br>
                      <button 
                        type="submit"
                        className="w-full bg-linear-to-b from-blue-500 to-blue-700 text-white px-8 py-2 rounded shadow-md font-bold hover:brightness-110 active:scale-95 transition-all"
                      >Submit
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {step === 'generating' && (
                <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="mb-6 text-blue-600"
                    >
                    <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full" />
                    </motion.div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Analyzing the Line of Destiny...</h3>
                  <p className="text-sm text-gray-500 max-w-xs">Processing your biological and temporal data. Please do not close this window.</p>
                </div>
              )}

              {step === 'result' && (
                <div className="flex-1 flex flex-col overflow-hidden">
                  <div className="bg-black flex-1 flex items-center justify-center overflow-hidden">
                    {predictionImage && (
                      <motion.img 
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        src={predictionImage} 
                        alt="Prediction" 
                        className="w-full h-full object-fill"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </div>
                  <div className="p-4 bg-gray-100 border-t border-gray-300 flex justify-between items-center">
                    <div className="text-[10px] text-gray-500 font-mono">
                      PREDICTION_ID: {Math.random().toString(36).substring(7).toUpperCase()}
                    </div>
                    <button 
                      onClick={() => setStep('form')}
                      className="text-xs font-bold text-blue-600 hover:underline"
                    >
                      Retry
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Status Bar */}
            <div className="h-6 bg-[#ebebeb] border-t border-[#d0d0d0] flex items-center px-3 text-[10px] text-[#666] gap-4">
              <span className="flex items-center gap-1"><Cpu size={10} /> CPU: 45%</span>
              <span className="flex items-center gap-1"><Monitor size={10} /> RAM: 2.4GB</span>
              <span className="ml-auto">Version 1.0.28</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Taskbar */}
      <div className="h-12 bg-[#000000]/80 border-t border-white/10 flex items-center px-0 gap-0 z-40">
        {/* Windows 8 Start Button */}
        <div 
          onClick={handleOpenCredits}
          className="w-14 h-full flex items-center justify-center hover:bg-white/10 active:bg-white/20 transition-colors cursor-pointer group"
        >
          <div className="relative w-6 h-6 transform skew-x-[-10deg]">
            <div className="absolute top-0 left-0 w-[11px] h-[11px] bg-white group-hover:bg-blue-400 transition-colors" />
            <div className="absolute top-0 right-0 w-[11px] h-[11px] bg-white group-hover:bg-blue-400 transition-colors" />
            <div className="absolute bottom-0 left-0 w-[11px] h-[11px] bg-white group-hover:bg-blue-400 transition-colors" />
            <div className="absolute bottom-0 right-0 w-[11px] h-[11px] bg-white group-hover:bg-blue-400 transition-colors" />
          </div>
        </div>
        
        <div className="flex-1 flex gap-1 h-full items-center px-2">
          {isOpen && (
            <div className="h-full px-4 bg-white/10 border-b-2 border-blue-500 flex items-center gap-2 text-white text-xs font-medium">
              <FileText size={16} />
              <span>yourself.exe</span>
            </div>
          )}
          {isCreditsOpen && (
            <div className="h-full px-4 bg-white/10 border-b-2 border-green-500 flex items-center gap-2 text-white text-xs font-medium">
              <span className="text-sm font-bold text-gray-300">©</span>
              <span>Credits</span>
            </div>
          )}
        </div>
        
        <div className="h-full px-4 flex items-center gap-4 text-white text-xs font-medium hover:bg-white/5 transition-colors cursor-pointer">
          <div className="flex flex-col items-end">
            <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            <span className="text-[10px] opacity-60">{new Date().toLocaleDateString()}</span>
          </div>
        </div>
        
        {/* Show Desktop Button (Win 8 style) */}
        <div className="w-2 h-full border-l border-white/10 hover:bg-white/10 cursor-pointer" />
      </div>

      {/* Scanline Effect */}
      <div className="scanline pointer-events-none" />
    </div>
  );
}

function DesktopIcon({ icon, label, onClick, highlight = false }: { icon: ReactNode, label: string, onClick?: () => void, highlight?: boolean }) {
  return (
    <div 
      onClick={onClick}
      className={`group flex flex-col items-center gap-1 p-2 rounded cursor-pointer transition-all hover:bg-white/10 active:bg-white/20 w-24 ${highlight ? 'animate-pulse' : ''}`}
    >
      <div className="drop-shadow-lg group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <span className="text-white text-[11px] text-center font-medium drop-shadow-md leading-tight">
        {label}
      </span>
    </div>
  );
}

function WindowButton({ icon, color = "hover:bg-gray-200", onClick }: { icon: ReactNode, color?: string, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-8 h-6 flex items-center justify-center rounded transition-colors ${color}`}
    >
      {icon}
    </button>
  );
}
