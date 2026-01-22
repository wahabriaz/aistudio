
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CURRICULUM, UNLOCK_PASSWORD } from './constants/curriculum';
import { Message, Topic, UserProgress, Phase } from './types';
import { geminiService } from './services/gemini';
import { 
  ChevronRight, 
  ChevronDown, 
  Lock, 
  CheckCircle, 
  Send, 
  Code, 
  BookOpen, 
  Terminal,
  Menu,
  X,
  Trophy,
  Rocket,
  Eye, 
  EyeOff,
  RefreshCw,
  ShieldCheck,
  Zap,
  Sparkles,
  History,
  Target,
  FileCode2,
  Cpu,
  Eraser,
  MessageSquareCode,
  Square,
  GraduationCap,
  ScrollText,
  Layout,
  Map,
  CodeXml,
  CircleStop,
  Check,
  ArrowRight,
  Info,
  Mic,
  MicOff,
  Download,
  Copy,
  PartyPopper,
  WifiOff,
  Wifi,
  Layers,
  LayoutGrid,
  Activity
} from 'lucide-react';

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentTopic, setCurrentTopic] = useState<Topic>(CURRICULUM[0].topics[0]);
  const [expandedPhases, setExpandedPhases] = useState<number[]>([0]);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  
  // Welcome Modal State
  const [showWelcomeModal, setShowWelcomeModal] = useState(true);

  // Voice Input States
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Quiz States
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [quizPhaseSelected, setQuizPhaseSelected] = useState<Phase | null>(null);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  // Pop-up States for Cheat Sheet and View Source
  const [showPopupModal, setShowPopupModal] = useState<null | 'cheatsheet' | 'sourcecode'>(null);
  const [popupContent, setPopupContent] = useState('');
  const [popupLoading, setPopupLoading] = useState(false);

  // Password & Security States
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [pendingTopic, setPendingTopic] = useState<Topic | null>(null);

  // Code Check Modal States
  const [showCodeCheckModal, setShowCodeCheckModal] = useState(false);
  const [codeCheckValue, setCodeCheckValue] = useState('');
  
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('js-master-progress-v10');
    return saved ? JSON.parse(saved) : {
      currentTopicId: "0-1",
      unlockedTopicIds: ["0-1"],
      completedTopicIds: [],
      lastPasswordUsed: false
    };
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem('js-master-progress-v10', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading]);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'bn-BD'; 

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          handleSendMessage(undefined, transcript);
        }
      };
      recognitionRef.current = recognition;
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      try {
        recognitionRef.current?.start();
      } catch (e) {
        console.error("Speech recognition start failed", e);
      }
    }
  };

  const handleStopGeneration = () => {
    if (isLoading) {
      setIsLoading(false);
    }
  };

  const startTopic = useCallback(async (topic: Topic) => {
    setIsLoading(true);
    setCurrentTopic(topic);
    
    // Special static content for Phase 0 Topic 1
    if (topic.id === "0-1") {
      const introText = `আসসালামু আলাইকুম! জাভাস্ক্রিপ্ট শেখার এই যাত্রায় আপনাকে স্বাগতম।

১. জাভাস্ক্রিপ্ট কী?
জাভাস্ক্রিপ্ট হলো একটি High-level, Interpreted এবং Scripting ল্যাঙ্গুয়েজ। মূলত এটি ব্যবহার করা হয় ওয়েবসাইটকে ইন্টারঅ্যাক্টিভ বা প্রাণবন্ত করার জন্য।

সহজভাবে বলতে গেলে:
- **HTML** দিয়ে ওয়েবসাইটের কঙ্কাল তৈরি করা হয়।
- **CSS** দিয়ে সেই স্ট্রাকচারকে ডিজাইন করা হয়।
- **JavaScript** দিয়ে সেই সাইটটিকে ইন্টারঅ্যাক্টিভ করা হয়।

২. জাভাস্ক্রিপ্ট কেন শিখবেন?
- এটি বর্তমান বিশ্বের অন্যতম জনপ্রিয় এবং প্রয়োজনীয় ভাষা।
- এটি দিয়ে ফ্রন্ট-এন্ড এবং ব্যাক-এন্ড উভয়ই করা সম্ভব।

৩. ছোট উদাহরণ:
\`\`\`javascript
let name = "বন্ধুরা";
console.log("হ্যালো " + name + "!"); 
\`\`\`

আপনার জন্য পরবর্তী ধাপ:
প্রথমে আপনার কম্পিউটারে একটি ব্রাউজার এবং একটি কোড এডিটর (যেমন VS Code) থাকতে হবে।`;
      
      setMessages([{
        id: Date.now().toString(),
        role: 'model',
        text: introText,
        timestamp: new Date()
      }]);
      setIsLoading(false);
      return;
    }

    const phase = CURRICULUM.find(p => p.id === topic.phase);
    try {
      const response = await geminiService.startChat(topic.title, phase?.title || "", topic.day);
      setMessages([{
        id: Date.now().toString(),
        role: 'model',
        text: response,
        timestamp: new Date()
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: "দুঃখিত, এপিআই সংযোগে সমস্যা হচ্ছে। আপনার ইন্টারনেট কানেকশন চেক করুন।",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    startTopic(currentTopic);
  }, []);

  const handleSendMessage = async (e?: React.FormEvent, customMsg?: string) => {
    if (e) e.preventDefault();
    const text = customMsg || inputText;
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    if (!customMsg) setInputText('');
    setIsLoading(true);

    try {
      const response = await geminiService.sendMessage(text);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response,
        timestamp: new Date()
      }]);
      
      if (response.toLowerCase().includes("well done") || response.toLowerCase().includes("দারুণ") || response.toLowerCase().includes("সম্পন্ন")) {
        markTopicCompleted(currentTopic.id);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePopupRequest = async (type: 'cheatsheet' | 'sourcecode') => {
    if (!isOnline) return alert("অফলাইন মোডে স্পেশাল কন্টেন্ট জেনারেট করা সম্ভব নয়।");
    setShowPopupModal(type);
    setPopupLoading(true);
    setPopupContent('');

    const phase = CURRICULUM.find(p => p.id === currentTopic.phase);
    try {
      const content = await geminiService.generateSpecialContent(currentTopic.title, phase?.title || "", type);
      setPopupContent(content);
    } catch (e) {
      setPopupContent("দুঃখিত, কন্টেন্ট জেনারেট করতে সমস্যা হয়েছে।");
    } finally {
      setPopupLoading(false);
    }
  };

  const handleQuickQuizClick = () => {
    if (!isOnline) return alert("কুইজ খেলার জন্য ইন্টারনেটে সংযুক্ত হতে হবে।");
    setShowQuizModal(true);
    setQuizPhaseSelected(null);
    setQuizQuestions([]);
    setQuizFinished(false);
    setQuizIndex(0);
    setQuizScore(0);
  };

  const startPhaseQuiz = async (phase: Phase) => {
    setQuizPhaseSelected(phase);
    setQuizLoading(true);
    setQuizQuestions([]);
    const summary = phase.topics.map(t => t.title).join(", ");
    try {
      const questions = await geminiService.generateQuiz(phase.title, summary);
      setQuizQuestions(questions);
    } catch (e) {
      alert("Error loading quiz.");
      setQuizPhaseSelected(null);
    } finally {
      setQuizLoading(false);
    }
  };

  const handleOptionSelect = (idx: number) => {
    if (showExplanation) return;
    setSelectedOption(idx);
    setShowExplanation(true);
    if (idx === quizQuestions[quizIndex].correctIndex) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleCheckCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeCheckValue.trim()) return;
    handleSendMessage(undefined, `আমার এই কোডটি চেক করুন:\n\`\`\`javascript\n${codeCheckValue}\n\`\`\``);
    setShowCodeCheckModal(false);
    setCodeCheckValue('');
  };

  const markTopicCompleted = (id: string) => {
    setProgress(prev => {
      const newCompleted = [...new Set([...prev.completedTopicIds, id])];
      let nextId = "";
      let foundCurrent = false;
      for (const phase of CURRICULUM) {
        for (const topic of phase.topics) {
          if (foundCurrent) {
            nextId = topic.id;
            break;
          }
          if (topic.id === id) foundCurrent = true;
        }
        if (nextId) break;
      }
      const newUnlocked = nextId ? [...new Set([...prev.unlockedTopicIds, nextId])] : prev.unlockedTopicIds;
      return { ...prev, completedTopicIds: newCompleted, unlockedTopicIds: newUnlocked };
    });
  };

  const handleTopicClick = (topic: Topic) => {
    if (!progress.unlockedTopicIds.includes(topic.id)) {
      setPendingTopic(topic);
      setShowPasswordModal(true);
      return;
    }
    startTopic(topic);
    if (showMobileSidebar) setShowMobileSidebar(false);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.toLowerCase() === UNLOCK_PASSWORD.toLowerCase()) {
      if (pendingTopic) {
        setProgress(prev => ({
          ...prev,
          unlockedTopicIds: [...new Set([...prev.unlockedTopicIds, pendingTopic.id])]
        }));
        startTopic(pendingTopic);
      }
      setShowPasswordModal(false);
      setPasswordInput('');
    } else {
      alert("ভুল পাসওয়ার্ড! 'wahab riaz' লিখে ট্রাই করুন।");
    }
  };

  const renderMarkdown = (text: string) => {
    return text.split('```').map((part, i) => i % 2 === 1 ? (
      <div key={i} className="my-4 bg-[#0a0f1d] rounded-xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="bg-slate-900/50 px-4 py-2 border-b border-slate-800 flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase tracking-widest">
          Code Block
          <button onClick={() => navigator.clipboard.writeText(part.trim())} className="hover:text-yellow-400 flex items-center gap-1.5 transition-colors">
            <Copy size={12} /> Copy
          </button>
        </div>
        <pre className="p-4 text-emerald-400 text-xs sm:text-sm overflow-x-auto font-mono leading-relaxed custom-scrollbar">
          {part.trim()}
        </pre>
      </div>
    ) : (
      <div key={i} className="whitespace-pre-wrap leading-relaxed text-slate-200 font-medium text-sm sm:text-base">
        {part}
      </div>
    ));
  };

  return (
    <div className="flex h-[100dvh] w-full bg-[#020617] text-slate-100 overflow-hidden font-sans">
      {/* Welcome Popup Modal */}
      {showWelcomeModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-500">
          <div className="bg-[#0f172a] border border-slate-800 p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] w-full max-w-xl shadow-[0_0_100px_rgba(250,204,21,0.15)] text-center space-y-6 sm:space-y-10 animate-in zoom-in duration-500 border-t-yellow-400/30">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-yellow-400 blur-3xl opacity-20 animate-pulse" />
              <div className="p-5 sm:p-6 bg-yellow-400/10 rounded-[2rem] border border-yellow-400/20 text-yellow-400 relative">
                <PartyPopper size={56} strokeWidth={1.5} />
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight">আসসালামু আলাইকুম!</h2>
              <p className="text-lg sm:text-xl font-bold text-slate-300">জাভাস্ক্রিপ্ট শেখার এই রোমাঞ্চকর যাত্রায় তোমাকে স্বাগতম।</p>
              <div className="pt-4 border-t border-slate-800 inline-block w-24" />
              <p className="text-[10px] text-yellow-400 font-black uppercase tracking-[0.4em]">Created by Wahab Riaz</p>
            </div>
            <button 
              onClick={() => setShowWelcomeModal(false)}
              className="w-full py-5 bg-yellow-400 text-slate-950 font-black uppercase tracking-widest rounded-2xl hover:bg-yellow-300 transition-all shadow-xl active:scale-[0.97] text-sm"
            >
              যাত্রা শুরু করি!
            </button>
          </div>
        </div>
      )}

      {/* Sidebar Overlay for Mobile */}
      {showMobileSidebar && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden animate-in fade-in duration-300" 
          onClick={() => setShowMobileSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-[80%] sm:w-72 bg-[#0b0e14] border-r border-slate-800 transition-transform duration-300 lg:static lg:translate-x-0 ${showMobileSidebar ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-400 text-slate-900 rounded-xl animate-float flex items-center justify-center font-black text-sm shadow-[0_0_15px_rgba(247,223,30,0.3)]">JS</div>
              <h1 className="text-lg font-black text-white italic tracking-tight">JS Engineering</h1>
            </div>
            <button className="lg:hidden text-slate-400 p-2 hover:bg-slate-800 rounded-lg" onClick={() => setShowMobileSidebar(false)}><X size={20} /></button>
          </div>
          <nav className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {CURRICULUM.map(phase => (
              <div key={phase.id} className="space-y-1">
                <button 
                  onClick={() => setExpandedPhases(prev => prev.includes(phase.id) ? prev.filter(p => p !== phase.id) : [...prev, phase.id])}
                  className="flex items-center justify-between w-full px-2 py-2 text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-yellow-400 transition-colors"
                >
                  <span className="truncate pr-2">{phase.title}</span>
                  {expandedPhases.includes(phase.id) ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>
                {expandedPhases.includes(phase.id) && (
                  <div className="space-y-1 pl-1">
                    {phase.topics.map(topic => (
                      <button
                        key={topic.id}
                        onClick={() => handleTopicClick(topic)}
                        className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all text-left group ${currentTopic.id === topic.id ? 'bg-yellow-400/10 text-yellow-400 ring-1 ring-yellow-400/30' : 'text-slate-400 hover:bg-slate-800'}`}
                      >
                        <div className="shrink-0">
                          {progress.completedTopicIds.includes(topic.id) ? <CheckCircle size={16} fill="currentColor" className="text-emerald-500" /> : progress.unlockedTopicIds.includes(topic.id) ? <Zap size={16} /> : <Lock size={14} />}
                        </div>
                        <p className="text-xs font-bold leading-tight truncate">Day {topic.day}: {topic.title}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 flex flex-col relative min-w-0 bg-[#020617] h-full">
        {/* Dynamic Header */}
        <header className="h-16 border-b border-slate-800 bg-[#0f172a]/80 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <button className="p-2 hover:bg-slate-800 rounded-lg lg:hidden" onClick={() => setShowMobileSidebar(true)}><Menu size={24} className="text-slate-300" /></button>
            <div className="flex flex-col">
              <h2 className="text-sm sm:text-lg font-black text-white truncate text-visible tracking-tight">
                Day {currentTopic.day}: {currentTopic.title}
              </h2>
              <div className="flex items-center gap-2 lg:hidden">
                 <span className="text-[10px] font-bold text-yellow-400/70 uppercase">Phase {currentTopic.phase}</span>
              </div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-3">
             <div className="px-4 py-2 bg-yellow-400/10 border border-yellow-400/20 rounded-xl text-yellow-400 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest shadow-lg shadow-yellow-400/5">
               <Activity size={14} className="text-yellow-400" />
               <span>Phase {currentTopic.phase}</span>
             </div>
          </div>
        </header>

        {/* Chat Content */}
        <div 
          ref={scrollRef} 
          className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8 custom-scrollbar scroll-smooth"
          onClick={() => { if(showMobileSidebar) setShowMobileSidebar(false); }}
        >
          {messages.map((msg) => (
            <div key={msg.id} className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
              <div className={`max-w-[96%] sm:max-w-[80%] lg:max-w-[70%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border ${msg.role === 'user' ? 'bg-yellow-400 text-slate-900 font-extrabold border-yellow-300 shadow-xl' : 'bg-[#0f172a] border-slate-800 text-slate-50 shadow-lg'}`}>
                  <div className={`prose prose-invert prose-slate max-w-none prose-sm sm:prose-base font-bold whitespace-pre-wrap leading-relaxed`}>
                    {renderMarkdown(msg.text)}
                  </div>
                </div>
                <div className={`flex items-center gap-2 mt-2 px-3 text-[10px] text-slate-500 font-bold ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <span className={msg.role === 'user' ? 'text-yellow-500' : 'text-emerald-500'}>{msg.role === 'user' ? 'YOU' : 'JS GURU'}</span>
                  <span className="opacity-50">•</span>
                  <span>{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full gap-4 pt-4">
              <div className="bg-[#0f172a] border border-slate-800 p-4 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce [animation-delay:200ms]" />
                  <span className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce [animation-delay:400ms]" />
                </div>
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Generating Knowledge...</span>
              </div>
              <button onClick={handleStopGeneration} className="px-5 py-2.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl font-black text-[10px] uppercase hover:bg-red-500/20 transition-all flex items-center gap-2">
                <CircleStop size={14} /> Stop
              </button>
            </div>
          )}
        </div>

        {/* Adaptive Footer */}
        <footer className="p-4 bg-[#0f172a] border-t border-slate-800 shrink-0 shadow-2xl z-40">
          {!isOnline && (
            <div className="mb-4 p-2 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-[10px] text-red-400 font-black uppercase tracking-widest justify-center">
              <WifiOff size={16} /> Offline: Limited functions
            </div>
          )}
          <div className="max-w-6xl mx-auto flex flex-col gap-4">
            <form onSubmit={handleSendMessage} className="flex items-center gap-3">
              <div className="flex-1 relative group">
                <input
                  type="text"
                  value={inputText}
                  disabled={!isOnline}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={!isOnline ? "Connect to internet to chat" : (isListening ? "Listening to you..." : "Message JS Guru...")}
                  className={`w-full bg-[#1e293b] border ${isListening ? 'border-yellow-400 ring-4 ring-yellow-400/10' : 'border-slate-800'} rounded-2xl px-5 py-3.5 pr-14 text-sm font-bold focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none text-white placeholder:text-slate-500 transition-all disabled:opacity-50`}
                />
                <button
                  type="button"
                  onClick={toggleListening}
                  disabled={!isOnline}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl transition-all ${isListening ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/20' : 'text-slate-500 hover:text-yellow-400 hover:bg-slate-800 disabled:opacity-0'}`}
                >
                  {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                </button>
              </div>
              <button disabled={!inputText.trim() || isLoading || !isOnline} className="bg-yellow-400 hover:bg-yellow-300 disabled:bg-slate-800 disabled:text-slate-600 h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-2xl text-slate-950 transition-all flex items-center justify-center shadow-xl shadow-yellow-400/10 active:scale-90">
                <Send size={24} strokeWidth={2.5} />
              </button>
            </form>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: "Check Code", icon: <CodeXml size={16} className="text-emerald-500" />, action: () => setShowCodeCheckModal(true), color: "emerald" },
                { label: "More Details", icon: <Sparkles size={16} className="text-blue-500" />, action: () => handleSendMessage(undefined, `Tell me more about ${currentTopic.title} with advanced analogies.`), color: "blue" },
                { label: "Quick Quiz", icon: <GraduationCap size={16} className="text-orange-500" />, action: handleQuickQuizClick, color: "orange" },
                { label: "Cheat Sheet", icon: <ScrollText size={16} className="text-purple-500" />, action: () => handlePopupRequest('cheatsheet'), color: "purple" },
                { label: "View Source", icon: <Layout size={16} className="text-pink-500" />, action: () => handlePopupRequest('sourcecode'), color: "pink" },
                { label: "Roadmap", icon: <Map size={16} className="text-yellow-400" />, action: () => setShowMobileSidebar(true), color: "yellow" }
              ].map((btn, i) => (
                <button 
                  key={i}
                  disabled={!isOnline && btn.label !== "Roadmap"}
                  onClick={btn.action}
                  className="flex items-center justify-center gap-2 py-3 bg-[#1e293b] border border-slate-800 rounded-xl hover:border-slate-600 text-white font-black text-[9px] uppercase tracking-wider group transition-all active:scale-95 disabled:opacity-50"
                >
                  <span className="group-hover:scale-110 transition-transform">{btn.icon}</span>
                  <span className="truncate">{btn.label}</span>
                </button>
              ))}
            </div>
          </div>
        </footer>
      </main>

      {/* Responsive Popup Modals */}
      {showPopupModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6 bg-slate-950/98 backdrop-blur-2xl animate-in fade-in duration-300">
          <div className="bg-[#0f172a] border border-slate-800 rounded-3xl w-full max-w-6xl shadow-2xl overflow-hidden flex flex-col h-[94vh] sm:h-[90vh] border-t-yellow-400/20">
            <div className="flex items-center justify-between p-6 sm:p-8 border-b border-slate-800 shrink-0">
              <div className="flex items-center gap-4 truncate">
                <div className={`p-3 rounded-2xl border ${showPopupModal === 'cheatsheet' ? 'bg-purple-500/10 text-purple-500 border-purple-500/20' : 'bg-pink-500/10 text-pink-500 border-pink-500/20'}`}>
                  {showPopupModal === 'cheatsheet' ? <ScrollText size={32} /> : <Layout size={32} />}
                </div>
                <div className="truncate">
                  <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tighter">{showPopupModal === 'cheatsheet' ? "Cheat Sheet" : "Source Code"}</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest truncate">{currentTopic.title}</p>
                </div>
              </div>
              <button onClick={() => setShowPopupModal(null)} className="p-2.5 hover:bg-slate-800 rounded-xl transition-colors"><X size={28} className="text-slate-400" /></button>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 sm:p-12">
              {popupLoading ? (
                <div className="h-full flex flex-col items-center justify-center gap-8 text-center">
                  <div className="relative">
                    <div className={`w-20 h-20 sm:w-24 sm:h-24 border-4 ${showPopupModal === 'cheatsheet' ? 'border-purple-500/10 border-t-purple-500' : 'border-pink-500/10 border-t-pink-500'} rounded-full animate-spin`} />
                    <Rocket size={32} className="text-yellow-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce" />
                  </div>
                  <p className="text-xl font-black text-white uppercase tracking-tighter">Analyzing Specs...</p>
                </div>
              ) : (
                <div className="animate-in slide-in-from-bottom-6 duration-500">
                  {renderMarkdown(popupContent)}
                </div>
              )}
            </div>
            <div className="p-6 border-t border-slate-800 flex justify-end gap-3 shrink-0">
               {popupContent && (
                  <button 
                    onClick={() => navigator.clipboard.writeText(popupContent)} 
                    className="px-6 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-300 font-black uppercase text-xs hover:text-white transition-all flex items-center gap-2"
                  >
                    <Copy size={16} /> Copy All
                  </button>
                )}
              <button onClick={() => setShowPopupModal(null)} className="px-8 py-3 bg-slate-100 text-slate-950 font-black uppercase rounded-xl hover:bg-white text-xs">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Quiz Modal */}
      {showQuizModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 bg-slate-950/98 backdrop-blur-2xl animate-in fade-in duration-300">
          <div className="bg-[#0f172a] border border-slate-800 rounded-[2rem] w-full max-w-3xl shadow-2xl flex flex-col h-[94vh] sm:h-[85vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 sm:p-8 border-b border-slate-800">
              <div className="flex items-center gap-4 overflow-hidden">
                <div className="p-3 bg-orange-500/10 text-orange-500 rounded-2xl border border-orange-500/20">
                  <GraduationCap size={32} />
                </div>
                <div className="truncate">
                  <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tighter">{quizPhaseSelected ? `Assessment` : "Quiz Phase"}</h3>
                </div>
              </div>
              <button onClick={() => setShowQuizModal(false)} className="p-2 hover:bg-slate-800 rounded-full transition-colors"><X size={28} className="text-slate-400" /></button>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 sm:p-10">
              {!quizPhaseSelected ? (
                <div className="grid gap-3">
                  {CURRICULUM.map(phase => {
                    const isPhaseUnlocked = phase.topics.some(t => progress.unlockedTopicIds.includes(t.id));
                    return (
                      <button 
                        key={phase.id}
                        disabled={!isPhaseUnlocked}
                        onClick={() => startPhaseQuiz(phase)}
                        className={`w-full p-5 rounded-2xl border transition-all flex items-center justify-between group ${isPhaseUnlocked ? 'bg-slate-800/40 border-slate-800 hover:border-yellow-400/50 hover:bg-slate-800' : 'opacity-40 grayscale cursor-not-allowed'}`}
                      >
                        <div className="flex items-center gap-4 truncate">
                          <div className={`p-2 rounded-xl font-black text-[10px] ${isPhaseUnlocked ? 'bg-yellow-400 text-slate-950' : 'bg-slate-800 text-slate-600'}`}>P{phase.id}</div>
                          <h4 className="text-sm sm:text-base font-black text-white group-hover:text-yellow-400 transition-colors truncate">{phase.title}</h4>
                        </div>
                        {isPhaseUnlocked && <ChevronRight size={20} className="text-slate-600 group-hover:text-yellow-400 transition-all" />}
                      </button>
                    );
                  })}
                </div>
              ) : quizLoading ? (
                <div className="h-full flex flex-col items-center justify-center gap-8">
                  <div className="w-20 h-20 border-4 border-orange-500/10 border-t-orange-500 rounded-full animate-spin" />
                  <p className="text-lg font-black text-white uppercase tracking-tighter">Preparing...</p>
                </div>
              ) : quizFinished ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-10">
                   <Trophy size={80} className="text-yellow-400 animate-bounce" />
                   <h4 className="text-5xl font-black text-white">Score: {quizScore}/{quizQuestions.length}</h4>
                   <button onClick={() => setShowQuizModal(false)} className="w-full py-5 bg-yellow-400 text-slate-950 font-black uppercase rounded-2xl text-lg">Return to Study</button>
                </div>
              ) : quizQuestions.length > 0 ? (
                <div className="space-y-8">
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">
                    <span>Question {quizIndex + 1} of {quizQuestions.length}</span>
                    <span>Progress: {Math.round(((quizIndex + 1) / quizQuestions.length) * 100)}%</span>
                  </div>
                  <h4 className="text-lg sm:text-2xl font-bold text-white leading-snug">{quizQuestions[quizIndex].question}</h4>
                  <div className="grid gap-3">
                    {quizQuestions[quizIndex].options.map((opt, idx) => (
                      <button 
                        key={idx}
                        disabled={showExplanation}
                        onClick={() => handleOptionSelect(idx)}
                        className={`w-full p-5 rounded-2xl border text-left flex items-center gap-4 transition-all ${showExplanation ? (idx === quizQuestions[quizIndex].correctIndex ? 'bg-emerald-500/10 border-emerald-500 ring-2 ring-emerald-500/20' : selectedOption === idx ? 'bg-red-500/10 border-red-500' : 'opacity-30') : 'bg-slate-800 hover:border-yellow-400 active:scale-[0.98]'}`}
                      >
                        <span className="text-sm font-bold">{opt}</span>
                      </button>
                    ))}
                  </div>
                  {showExplanation && (
                    <div className="p-6 bg-[#0a0f1d] rounded-[2rem] border border-slate-800 space-y-6 animate-in slide-in-from-top-4">
                      <div className="flex items-center gap-3 text-emerald-500 font-black uppercase text-xs">
                        <Info size={18} /> Explantion
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">{quizQuestions[quizIndex].explanation}</p>
                      <button onClick={handleNextQuestion} className="w-full py-4 bg-yellow-400 text-slate-950 font-black uppercase rounded-xl text-sm">Next Challenge</button>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {/* Code Review Modal */}
      {showCodeCheckModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 bg-slate-950/95 backdrop-blur-3xl animate-in fade-in duration-300">
          <div className="bg-[#0f172a] border border-slate-800 p-8 rounded-[2.5rem] w-full max-w-4xl shadow-2xl flex flex-col h-[94vh] sm:h-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-6 shrink-0">
              <div className="flex items-center gap-4">
                <ShieldCheck size={32} className="text-emerald-500" />
                <h3 className="text-xl font-black text-white uppercase tracking-tight">Code Review Engine</h3>
              </div>
              <button onClick={() => setShowCodeCheckModal(false)} className="p-2 hover:bg-slate-800 rounded-xl transition-colors"><X size={28} /></button>
            </div>
            <form onSubmit={handleCheckCodeSubmit} className="flex-1 flex flex-col space-y-6 mt-6">
              <textarea
                autoFocus
                value={codeCheckValue}
                onChange={(e) => setCodeCheckValue(e.target.value)}
                placeholder="// Paste your production-grade JS code here..."
                className="flex-1 w-full bg-[#0b0e14] border border-slate-800 rounded-[2rem] p-6 text-emerald-400 focus:ring-4 focus:ring-emerald-500/10 outline-none font-mono text-xs sm:text-sm resize-none custom-scrollbar"
              />
              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <button type="button" onClick={() => setShowCodeCheckModal(false)} className="w-full py-4 bg-slate-800 text-slate-300 font-black rounded-xl text-xs uppercase">Cancel</button>
                <button type="submit" disabled={!codeCheckValue.trim()} className="w-full py-4 bg-emerald-500 text-slate-950 font-black rounded-xl active:scale-[0.98] transition-all text-xs uppercase disabled:opacity-50">Analyze Now</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Security Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/98 backdrop-blur-3xl">
          <div className="bg-[#0f172a] border border-slate-800 p-10 rounded-[3rem] w-full max-w-md text-center space-y-10 border-t-yellow-400/20 shadow-2xl">
            <div className="relative inline-block">
               <div className="absolute inset-0 bg-yellow-400 blur-3xl opacity-20" />
               <Lock size={48} className="text-yellow-400 relative" />
            </div>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight">Day Restricted</h3>
            <form onSubmit={handlePasswordSubmit} className="space-y-6">
              <input
                type="password"
                autoFocus
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="ENTER PASSKEY"
                className="w-full bg-[#1e293b] border border-slate-800 rounded-2xl px-6 py-5 text-white text-center font-mono text-2xl outline-none focus:border-yellow-400 transition-colors"
              />
              <div className="flex gap-4">
                <button type="button" onClick={() => setShowPasswordModal(false)} className="flex-1 py-4 bg-slate-800 text-slate-300 font-black rounded-xl text-xs uppercase tracking-widest">Back</button>
                <button type="submit" className="flex-1 py-4 bg-yellow-400 text-slate-950 font-black rounded-xl text-xs uppercase tracking-widest">Unlock</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
