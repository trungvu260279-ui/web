import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, Activity, CheckCircle2, XCircle, RefreshCw, ShieldCheck, ArrowRight, MousePointer2,
  BookOpen, X, Sparkles, Trophy, ClipboardList, Play, RotateCcw
} from 'lucide-react';
import { LEVELS } from './gameData';
import { KNOWLEDGE_DATA } from './knowledgeData'; 

// --- THUẬT TOÁN RANDOM (Fisher-Yates Shuffle) ---
const shuffleArray = (array) => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

// --- 1. CHIP ĐÁP ÁN ---
const ChipOption = ({ option, isSelected, onClick, disabled }) => {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isSelected ? { 
        opacity: 1,
        scale: 1.05, 
        borderColor: '#22d3ee', 
        boxShadow: '0 0 20px rgba(34, 211, 238, 0.6)',
        backgroundColor: 'rgba(8, 51, 68, 0.9)'
      } : { 
        opacity: 1,
        scale: 1, 
        borderColor: 'rgba(6, 182, 212, 0.3)',
        boxShadow: '0 0 0px rgba(0,0,0,0)',
        backgroundColor: 'rgba(30, 41, 59, 0.8)'
      }}
      transition={{ duration: 0.2 }}
      onClick={() => !disabled && onClick(option)}
      whileHover={!disabled ? { scale: 1.02, backgroundColor: 'rgba(30, 41, 59, 1)' } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      className={`
        relative px-6 py-4 rounded-xl border-2 font-mono font-bold text-sm md:text-lg 
        transition-colors flex items-center gap-3 w-full md:w-auto justify-center
        ${disabled ? 'opacity-80 cursor-pointer' : 'cursor-pointer text-cyan-100'} 
      `}
    >
      <Cpu size={20} className={isSelected ? "text-cyan-300 animate-spin-slow" : "text-slate-500"} />
      {option.label}
    </motion.button>
  );
};

// --- 2. LỖI HỆ THỐNG (CORE) ---
const SystemCore = ({ level, status, onCoreClick, hasSelection, isExamMode }) => {
  const visualStatus = isExamMode ? 'playing' : status;

  return (
    <div 
      onClick={onCoreClick}
      className={`
        relative w-64 h-64 md:w-80 md:h-80 mx-auto mt-8 rounded-full flex flex-col items-center justify-center
        transition-all duration-500 cursor-pointer group
        ${hasSelection ? 'hover:scale-105' : ''}
      `}
    >
      <div className={`absolute inset-0 rounded-full border-4 border-dashed animate-[spin_10s_linear_infinite] opacity-30 
        ${visualStatus === 'correct' ? 'border-green-500' : visualStatus === 'wrong' ? 'border-red-500' : 'border-cyan-500'}
      `}></div>
      
      {hasSelection && (
        <div className="absolute inset-[-20px] rounded-full border-2 border-cyan-400/30 animate-ping opacity-20"></div>
      )}

      <div className={`
        absolute inset-4 rounded-full border-2 bg-slate-900/90 backdrop-blur-xl flex flex-col items-center justify-center overflow-hidden
        ${visualStatus === 'correct' ? 'border-green-400 shadow-[0_0_50px_rgba(34,197,94,0.5)]' : 
          visualStatus === 'wrong' ? 'border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.5)]' : 
          hasSelection ? 'border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.3)] bg-slate-800' :
          'border-slate-700 shadow-none'}
      `}>
        <AnimatePresence mode='wait'>
          {visualStatus === 'playing' && (
            <motion.div 
              key="playing-state"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="text-center p-4 z-10 w-full flex flex-col items-center"
            >
              {isExamMode ? (
                 <ShieldCheck size={64} className="text-slate-700 mb-3 opacity-50" />
              ) : (
                level.visualPreview ? (
                  <div 
                    className="w-24 h-24 rounded-full border-4 border-white/20 mb-4 shadow-2xl shrink-0" 
                    style={{ backgroundColor: level.visualPreview }}
                  />
                ) : (
                  <ShieldCheck size={64} className="text-slate-600 mb-3" />
                )
              )}
              
              <div className="text-xl md:text-2xl font-black text-white font-mono tracking-tighter line-clamp-3">
                {isExamMode ? (
                    <span className="text-6xl text-slate-700 font-black tracking-tighter animate-pulse">?</span>
                ) : (
                    level.targetValue
                )}
              </div>

              <div className={`mt-4 text-xs font-bold tracking-widest uppercase flex items-center gap-2 justify-center
                ${hasSelection ? 'text-cyan-400 animate-bounce' : 'text-slate-500'}
              `}>
                {hasSelection ? (
                  <> <MousePointer2 size={14} /> {isExamMode ? "Xác nhận >>" : "Nạp chip"} </>
                ) : (
                  "Vui lòng chọn chip"
                )}
              </div>
            </motion.div>
          )}

          {visualStatus === 'correct' && (
            <motion.div key="correct-state" initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center text-green-400">
              <CheckCircle2 size={80} />
              <span className="font-bold text-xl mt-4 uppercase tracking-widest">Chính xác</span>
            </motion.div>
          )}

          {visualStatus === 'wrong' && (
            <motion.div key="wrong-state" initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center text-red-500">
              <XCircle size={80} />
              <span className="font-bold text-xl mt-4 uppercase tracking-widest">Sai mã</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- COMPONENT CON: THẺ KIẾN THỨC ---
const KnowledgeCard = ({ item }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
        {!item.anim && item.icon}
      </div>
      <div className="flex items-start gap-3 relative z-10">
        <div className="p-3 rounded-lg bg-slate-900 border border-slate-600 shadow-inner flex items-center justify-center">
          {item.icon}
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-white text-lg">{item.name}</h4>
          <p className="text-sm text-slate-300 mb-2 leading-relaxed">{item.desc}</p>
        </div>
      </div>
    </motion.div>
  );
};

// --- SIDEBAR KIẾN THỨC ---
const KnowledgeHub = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('colors'); 
  const currentData = KNOWLEDGE_DATA[activeTab];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
          <motion.div 
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full md:w-[500px] bg-[#0f172a] border-l border-cyan-500/30 shadow-2xl z-50 flex flex-col"
          >
            <div className="p-6 border-b border-slate-700 bg-slate-900/50">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2 text-cyan-400">
                  <BookOpen size={24} />
                  <h2 className="text-xl font-bold uppercase tracking-widest">Kho Tàng Kiến Thức</h2>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
                  <X size={24} className="text-slate-400" />
                </button>
              </div>
              <div className="flex p-1 bg-slate-800 rounded-lg">
                {Object.keys(KNOWLEDGE_DATA).map((key) => {
                   const tabData = KNOWLEDGE_DATA[key];
                   return (
                    <button 
                      key={key}
                      onClick={() => setActiveTab(key)}
                      className={`flex-1 py-2 text-xs font-bold uppercase rounded-md transition-all flex items-center justify-center gap-2 ${activeTab === key ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                    >
                      {tabData.icon} {tabData.label}
                    </button>
                   )
                })}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
               <div className="space-y-3">
                 {currentData.items.map(item => (
                   <KnowledgeCard key={item.id} item={item} />
                 ))}
               </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- MÀN HÌNH CHÀO (MENU) ---
const StartScreen = ({ onStart }) => {
  const [numQuestions, setNumQuestions] = useState(20);

  return (
    <div className="w-screen h-screen bg-slate-950 flex flex-col items-center justify-center text-white p-4 font-mono relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#083344_1px,transparent_1px),linear-gradient(to_bottom,#083344_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
        
        <div className="z-10 text-center max-w-2xl w-full bg-slate-900/80 backdrop-blur-xl border border-cyan-500/30 p-8 rounded-3xl shadow-2xl">
            <div className="mb-6 flex justify-center">
                <div className="p-4 bg-cyan-500/10 rounded-full border-2 border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.3)]">
                    <Activity size={64} className="text-cyan-400" />
                </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-2">
                COLOR_DEFENSE
            </h1>
            <p className="text-slate-400 mb-8">Hệ thống trắc nghiệm kiến thức Tin học & Mạng</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {/* Mode Luyện tập */}
                <button 
                    onClick={() => onStart('practice', LEVELS.length)}
                    className="group relative p-6 bg-slate-800 hover:bg-slate-700 border-2 border-slate-600 hover:border-cyan-400 rounded-2xl transition-all text-left"
                >
                    <div className="flex items-center gap-3 mb-2 text-cyan-400">
                        <Play size={24} />
                        <h3 className="font-bold text-xl">Luyện tập</h3>
                    </div>
                    <p className="text-xs text-slate-400">Hiện đáp án ngay lập tức. Có gợi ý. Không giới hạn thời gian.</p>
                </button>

                {/* Mode Kiểm tra */}
                <div className="flex flex-col gap-2">
                    <button 
                        onClick={() => onStart('exam', numQuestions)}
                        className="group relative p-6 bg-slate-800 hover:bg-red-900/20 border-2 border-slate-600 hover:border-red-400 rounded-2xl transition-all text-left flex-1"
                    >
                        <div className="flex items-center gap-3 mb-2 text-red-400">
                            <ClipboardList size={24} />
                            <h3 className="font-bold text-xl">Kiểm tra</h3>
                        </div>
                        <p className="text-xs text-slate-400">Ẩn đáp án. Tính điểm thang 100. Đảo câu hỏi.</p>
                    </button>
                    
                    <div className="flex items-center justify-between bg-slate-800 p-3 rounded-xl border border-slate-700">
                        <span className="text-xs font-bold text-slate-300 ml-2">Số câu hỏi thi:</span>
                        <select 
                            value={numQuestions} 
                            onChange={(e) => setNumQuestions(Number(e.target.value))}
                            className="bg-slate-900 border border-slate-600 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-1 outline-none"
                        >
                            <option value={10}>10 câu</option>
                            <option value={20}>20 câu</option>
                            <option value={50}>50 câu</option>
                            <option value={100}>100 câu</option>
                            <option value={LEVELS.length}>Tất cả ({LEVELS.length})</option>
                        </select>
                    </div>
                </div>
            </div>
            
            <div className="text-xs text-slate-600 font-mono">
                Database: {LEVELS.length} questions loaded.
            </div>
        </div>
    </div>
  );
};

// --- 3. ỨNG DỤNG CHÍNH ---
export default function CyberSecurityGame() {
  const [appState, setAppState] = useState('menu'); // menu, game, result
  const [gameMode, setGameMode] = useState('practice'); // practice, exam
  
  const [gameLevels, setGameLevels] = useState([]);
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  
  // Game State
  const [gameStatus, setGameStatus] = useState('playing'); // playing, correct, wrong
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedChip, setSelectedChip] = useState(null); 
  const [showExplanation, setShowExplanation] = useState(false);
  const [isHubOpen, setIsHubOpen] = useState(false);

  // --- HÀM KHỞI TẠO GAME ---
  const startGame = (mode, count) => {
    let shuffled = shuffleArray([...LEVELS]);
    if (count < shuffled.length) {
        shuffled = shuffled.slice(0, count);
    }
    // Trộn đáp án trong từng câu hỏi
    const processedLevels = shuffled.map(level => ({
        ...level,
        options: shuffleArray([...level.options])
    }));

    setGameLevels(processedLevels);
    setGameMode(mode);
    setCurrentLevelIdx(0);
    setScore(0);
    setCorrectCount(0);
    setGameStatus('playing');
    setSelectedChip(null);
    setShowExplanation(false);
    setAppState('game');
  };

  const currentLevel = gameLevels[currentLevelIdx];

  const handleChipClick = (option) => {
    if (gameStatus !== 'playing') return;
    
    if (selectedChip?.id === option.id) {
      setSelectedChip(null);
    } else {
      setSelectedChip(option);
    }
  };

  const handleCoreClick = () => {
    if (gameStatus !== 'playing' || !selectedChip) return;

    const isCorrect = selectedChip.isCorrect;

    if (gameMode === 'practice') {
        // --- CHẾ ĐỘ LUYỆN TẬP ---
        if (isCorrect) {
            setGameStatus('correct');
            setScore(s => s + 10);
            setCorrectCount(c => c + 1);
        } else {
            setGameStatus('wrong');
        }
        setTimeout(() => setShowExplanation(true), 800);

    } else {
        // --- CHẾ ĐỘ KIỂM TRA (EXAM) ---
        if (isCorrect) {
            setCorrectCount(c => c + 1);
        }
        handleNextLevel();
    }
  };

  // --- XỬ LÝ CHUYỂN CẤP / THỬ LẠI ---
  const handleNextLevel = () => {
    setShowExplanation(false);
    setSelectedChip(null);
    setGameStatus('playing');

    if (currentLevelIdx < gameLevels.length - 1) {
      setCurrentLevelIdx(c => c + 1);
    } else {
      setAppState('result');
    }
  };

  // Hàm xử lý "Thử lại" cho chế độ Luyện tập
  const handleRetry = () => {
    setShowExplanation(false);
    setGameStatus('playing');
    setSelectedChip(null);
  };

  // --- MÀN HÌNH KẾT QUẢ ---
  if (appState === 'result') {
    const finalScore100 = Math.round((correctCount / gameLevels.length) * 100);
    let message = "";
    let colorClass = "text-white";

    if (finalScore100 >= 90) { message = "XUẤT SẮC!"; colorClass = "text-yellow-400"; }
    else if (finalScore100 >= 70) { message = "LÀM TỐT LẮM!"; colorClass = "text-green-400"; }
    else if (finalScore100 >= 50) { message = "ĐẠT YÊU CẦU"; colorClass = "text-cyan-400"; }
    else { message = "CẦN CỐ GẮNG HƠN"; colorClass = "text-red-400"; }

    return (
      <div className="w-screen h-screen bg-slate-950 flex flex-col items-center justify-center text-white p-4 font-mono">
        <div className="text-center space-y-6 border border-cyan-500/30 p-10 rounded-3xl bg-slate-900/50 backdrop-blur-xl max-w-lg w-full relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
          
          <Trophy size={64} className={`mx-auto mb-4 ${colorClass} drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]`} />
          
          <h1 className="text-3xl font-black uppercase tracking-widest text-slate-200">
            KẾT QUẢ {gameMode === 'exam' ? 'BÀI THI' : 'LUYỆN TẬP'}
          </h1>
          
          <div className="py-6 bg-slate-800/50 rounded-2xl border border-slate-700/50">
              <div className={`text-6xl font-black mb-2 ${colorClass}`}>{finalScore100}<span className="text-2xl text-slate-500">/100</span></div>
              <div className="text-slate-400 text-sm">Điểm số hệ 100</div>
          </div>

          <div className="flex justify-between px-8 text-sm font-bold text-slate-400">
              <div>Số câu đúng: <span className="text-white">{correctCount}</span></div>
              <div>Tổng số câu: <span className="text-white">{gameLevels.length}</span></div>
          </div>

          <p className={`font-bold text-lg tracking-wide ${colorClass}`}>{message}</p>

          <button 
            onClick={() => setAppState('menu')}
            className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 rounded-xl font-bold flex items-center justify-center gap-2 transition-all text-lg mt-4 shadow-lg shadow-cyan-900/20"
          >
            <RefreshCw size={24} /> VỀ MENU CHÍNH
          </button>
        </div>
      </div>
    );
  }

  // --- MÀN HÌNH MENU ---
  if (appState === 'menu') {
      return <StartScreen onStart={startGame} />;
  }

  // --- MÀN HÌNH GAMEPLAY ---
  return (
    <div className="w-screen h-screen bg-slate-950 text-white font-mono flex flex-col overflow-hidden relative selection:bg-cyan-500/30">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#083344_1px,transparent_1px),linear-gradient(to_bottom,#083344_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none"></div>

      {/* Header Info */}
      <header className="flex-none flex justify-between items-center px-6 py-4 border-b border-slate-800 bg-slate-900/80 backdrop-blur z-10">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg border animate-pulse ${gameMode === 'exam' ? 'bg-red-500/10 border-red-500/50' : 'bg-cyan-500/10 border-cyan-500/50'}`}>
            <Activity size={24} className={gameMode === 'exam' ? "text-red-400" : "text-cyan-400"} />
          </div>
          <div className="hidden md:block">
            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Mode</div>
            <div className={`font-bold text-lg uppercase ${gameMode === 'exam' ? "text-red-100" : "text-cyan-100"}`}>
                {gameMode === 'exam' ? 'EXAM_MODE' : 'TRAINING'}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
           {/* NÚT MỞ TRUNG TÂM KIẾN THỨC (Chỉ hiện ở chế độ luyện tập) */}
           {gameMode === 'practice' && (
               <button 
                onClick={() => setIsHubOpen(true)}
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg text-sm text-cyan-400 font-bold transition-all shadow-lg hover:shadow-cyan-500/20"
               >
                 <BookOpen size={16} /> <span className="hidden lg:inline">Tra cứu</span>
               </button>
           )}

          <div className="text-right">
            <div className="text-[10px] text-slate-500 uppercase font-bold">Question</div>
            <div className="font-bold text-xl text-white">{currentLevelIdx + 1}<span className="text-slate-600">/</span>{gameLevels.length}</div>
          </div>
          
          {gameMode === 'practice' && (
              <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700 min-w-[80px] text-center hidden sm:block">
                <span className="text-yellow-400 font-black text-xl">{score}</span> <span className="text-xs text-slate-400">PTS</span>
              </div>
          )}
        </div>
      </header>

      {/* Main Game Area */}
      <main className="flex-1 flex flex-col justify-between container mx-auto px-4 py-4 max-w-5xl z-0">
        <div className="text-center space-y-2 mt-4 flex-none">
          <h2 className="text-2xl md:text-4xl font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            {currentLevel.title}
          </h2>
          <p className="text-slate-400 text-sm md:text-lg max-w-2xl mx-auto">
            {currentLevel.desc}
          </p>
        </div>

        <div className="flex-1 flex items-center justify-center my-4">
          <SystemCore 
            level={currentLevel} 
            status={gameStatus} 
            hasSelection={!!selectedChip}
            onCoreClick={handleCoreClick}
            isExamMode={gameMode === 'exam'}
          />
        </div>

        <div className="flex-none mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            {currentLevel.options.map((opt) => (
              <ChipOption 
                key={`${currentLevelIdx}-${opt.id}`} 
                option={opt} 
                isSelected={selectedChip?.id === opt.id}
                onClick={handleChipClick}
                disabled={gameStatus !== 'playing'}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Modal Giải thích (Chỉ hiện ở chế độ Practice) */}
      <AnimatePresence>
        {showExplanation && gameMode === 'practice' && (
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className={`fixed bottom-0 left-0 right-0 p-6 md:p-8 rounded-t-[2rem] border-t-4 shadow-[0_-10px_50px_rgba(0,0,0,0.5)] z-50
              ${gameStatus === 'correct' ? 'bg-[#022c22] border-green-500' : 'bg-[#450a0a] border-red-500'}`}
          >
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  {gameStatus === 'correct' ? <CheckCircle2 className="text-green-400" size={28}/> : <XCircle className="text-red-400" size={28}/>}
                  <h3 className="font-black text-2xl text-white uppercase">
                    {gameStatus === 'correct' ? 'Chuẩn xác!' : 'Truy cập bị từ chối!'}
                  </h3>
                </div>
                <p className="text-white/90 text-lg leading-relaxed">
                  {currentLevel.explanation}
                </p>
              </div>
              
              {/* NÚT ĐIỀU HƯỚNG MODAL: Nếu sai thì hiện THỬ LẠI, nếu đúng thì TIẾP TỤC */}
              <button 
                onClick={gameStatus === 'correct' ? handleNextLevel : handleRetry}
                className={`w-full md:w-auto px-8 py-4 font-black rounded-xl hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-xl text-lg
                  ${gameStatus === 'correct' ? 'bg-white text-black' : 'bg-red-500 text-white'}`}
              >
                {gameStatus === 'correct' ? (
                  <>TIẾP TỤC <ArrowRight size={24} /></>
                ) : (
                  <>THỬ LẠI <RotateCcw size={24} /></>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Knowledge Hub Sidebar */}
      <KnowledgeHub isOpen={isHubOpen} onClose={() => setIsHubOpen(false)} />
    </div>
  );
}