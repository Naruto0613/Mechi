import { useState, useEffect, useMemo, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import vocabData from '../data/hsk.json';
import { Volume2, ChevronLeft, ChevronRight, Heart, RotateCcw, Book, Brain, PenTool, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { VocabWord, WordMastery } from '../types';
import { updateWordMastery, updateStudyStreak, updateHSKProgress, getWordMastery, getVocabPosition, saveVocabPosition } from '../lib/db';
import { getWordExamples } from '../lib/dictionary';
import toast from 'react-hot-toast';
import StrokeOrderModal from '../components/character/StrokeOrderModal';

export default function VocabModule() {
  const { profile, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<'flashcard' | 'practice'>('flashcard');
  const [showTranslation, setShowTranslation] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [masteryData, setMasteryData] = useState<Record<string, WordMastery>>({});
  const [loadingMastery, setLoadingMastery] = useState(false);
  const [positionLoaded, setPositionLoaded] = useState(false);
  const [jumpVal, setJumpVal] = useState('');
  const [activeStrokeHanzi, setActiveStrokeHanzi] = useState<string | null>(null);

  // Initialize streak on load
  useEffect(() => {
    if (profile) {
      updateStudyStreak(profile.uid).then(() => refreshProfile());
    }
  }, []);

  // Fetch mastery data
  useEffect(() => {
    async function fetchMastery() {
      if (!profile) return;
      setLoadingMastery(true);
      try {
        const data = await getWordMastery(profile.uid);
        setMasteryData(data);
      } catch (err) {
        console.error('Error fetching mastery:', err);
      } finally {
        setLoadingMastery(false);
      }
    }
    fetchMastery();
  }, [profile?.uid, profile?.selectedLevel]);

  const { categories, allWordsInCategory, rawLevelData } = useMemo(() => {
    const levelKey = `HSK${profile?.selectedLevel || 1}`;
    const rawData = (vocabData as any)[levelKey];
    
    let cats: string[] = [];
    let allMappedWords: any[] = [];

    if (Array.isArray(rawData)) {
      allMappedWords = rawData.map((w, i) => ({ 
        ...w, 
        id: `${levelKey}-${i}`, 
        category: 'Ерөнхий',
        level: profile?.selectedLevel || 1
      }));
      cats = ['Ерөнхий'];
    } else if (rawData && typeof rawData === 'object') {
      Object.entries(rawData).forEach(([cat, wordList]: [string, any]) => {
        cats.push(cat);
        const mapped = wordList.map((w: any, i: number) => ({
          ...w,
          id: `${levelKey}-${cat}-${i}`,
          category: cat,
          level: profile?.selectedLevel || 1
        }));
        allMappedWords = [...allMappedWords, ...mapped];
      });
      if (cats.length > 1) {
        cats = ['Бүгд', ...cats];
      }
    }

    const words = allMappedWords.map((w: any) => ({
      id: w.id,
      character: w.hanzi,
      pinyin: w.pinyin,
      translation: w.mongolian,
      level: w.level,
      category: w.category
    })) as VocabWord[];

    // Sort words: new > learning > mastered (mastered go to end)
    const sortedWords = [...words].sort((a, b) => {
      const statusA = masteryData[a.id]?.status || 'new';
      const statusB = masteryData[b.id]?.status || 'new';
      const order = { 'new': 0, 'learning': 1, 'mastered': 2 };
      return order[statusA] - order[statusB];
    });

    return { categories: cats, allWordsInCategory: sortedWords, rawLevelData: sortedWords };
  }, [profile?.selectedLevel, masteryData]);

  const filteredWords = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'Бүгд') return allWordsInCategory;
    return allWordsInCategory.filter(w => w.category === selectedCategory);
  }, [allWordsInCategory, selectedCategory]);

  // Reset translation when word index or mode changes
  useEffect(() => {
    setShowTranslation(false);
  }, [index, mode]);

  // Load saved position once when selectedCategory is set
  useEffect(() => {
    async function loadSavedPos() {
      if (!profile?.uid || !profile?.selectedLevel || !selectedCategory) return;
      try {
        const savedPos = await getVocabPosition(profile.uid, profile.selectedLevel);
        if (savedPos > 0) {
          const savedIndex = savedPos - 1;
          if (savedIndex >= 0 && savedIndex < filteredWords.length) {
            setIndex(savedIndex);
            setPositionLoaded(true);
            return;
          }
        }
      } catch (err) {
        console.error('Error loading position:', err);
      }
      setIndex(0);
      setPositionLoaded(true);
    }

    if (selectedCategory) {
      loadSavedPos();
    } else {
      setPositionLoaded(false);
    }
  }, [selectedCategory, profile?.selectedLevel, profile?.uid, filteredWords.length]);

  // Save position to Firestore whenever index changes and position is ready
  useEffect(() => {
    if (profile?.uid && profile?.selectedLevel && selectedCategory && positionLoaded) {
      saveVocabPosition(profile.uid, profile.selectedLevel, index + 1);
    }
  }, [index, profile?.uid, profile?.selectedLevel, selectedCategory, positionLoaded]);

  const handleJump = (amount: number) => {
    let newIndex = index + amount;
    if (newIndex < 0) {
      newIndex = 0;
    }
    if (newIndex >= filteredWords.length) {
      newIndex = filteredWords.length - 1;
    }
    setIndex(newIndex);
    setShowTranslation(false);
  };

  const handleJumpSubmit = (e: FormEvent) => {
    e.preventDefault();
    const pageNum = parseInt(jumpVal, 10);
    if (isNaN(pageNum)) {
      toast.error("Зөвхөн тоо оруулна уу.");
      return;
    }
    if (pageNum < 1 || pageNum > filteredWords.length) {
      toast.error(`Дугаар 1-ээс ${filteredWords.length} хооронд байх ёстой.`);
      return;
    }
    setIndex(pageNum - 1);
    setShowTranslation(false);
    setJumpVal('');
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % filteredWords.length);
    setShowTranslation(false);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + filteredWords.length) % filteredWords.length);
    setShowTranslation(false);
  };

  const playAudio = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.65;
    window.speechSynthesis.speak(utterance);
  };

  const onPractiseResult = async (wordId: string, isCorrect: boolean) => {
    if (!profile) return;
    try {
      await updateWordMastery(profile.uid, wordId, isCorrect);
      if (isCorrect) {
        toast.success('+10 XP олсон!', { duration: 2000, icon: '💰' });
      }
      
      // Fetch fresh mastery data to keep the UI & stats updated
      const freshMastery = await getWordMastery(profile.uid);
      setMasteryData(freshMastery);
      
      // Update overall progress percentage using fresh mastery data
      const masteredCount = Object.values(freshMastery).filter((m: any) => m.status === 'mastered').length;
      const totalWords = allWordsInCategory.length;
      const percentage = Math.round((masteredCount / totalWords) * 100);
      
      await updateHSKProgress(profile.uid, profile.selectedLevel, {
        vocabularyCompleted: percentage
      });

      refreshProfile();
    } catch (err) {
      console.error('Result update error:', err);
    }
  };

  if (loadingMastery) {
    return (
      <div className="flex flex-col items-center justify-center p-20 gap-4">
        <div className="w-12 h-12 border-4 border-primary-orange border-t-transparent rounded-full animate-spin" />
        <p className="text-ink/40 font-bold uppercase tracking-widest">Ачаалж байна...</p>
      </div>
    );
  }

  if (!selectedCategory) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 sm:space-y-12 py-3 sm:py-8">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-black text-muted hover:text-primary-orange transition-colors uppercase tracking-widest group min-h-[44px]"
        >
          <div className="w-10 h-10 rounded-full bg-white border border-border-sub flex items-center justify-center group-hover:border-primary-orange shrink-0">
            <ChevronLeft className="w-5 h-5" />
          </div>
          Дашборд руу буцах
        </button>

        <div className="text-center space-y-2 sm:space-y-4">
          <h1 className="text-2xl sm:text-4xl font-black text-ink">Юу сурмаар байна вэ?</h1>
          <p className="text-muted text-sm sm:text-lg">Суралцах ангиллаа сонгоно уу</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat, i) => {
            const catWords = cat === 'Бүгд' ? allWordsInCategory : allWordsInCategory.filter(w => w.category === cat);
            const totalCount = catWords.length;
            const masteredCount = catWords.filter(w => masteryData[w.id]?.status === 'mastered').length;
            const learningCount = catWords.filter(w => masteryData[w.id]?.status === 'learning').length;
            const pct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;
            
            return (
              <motion.button
                key={cat}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.03, translateY: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedCategory(cat)}
                className="bg-white p-5 sm:p-6 rounded-3xl sm:rounded-[2.5rem] border-2 border-border-sub hover:border-primary-orange hover:shadow-xl transition-all text-left flex flex-col justify-between min-h-[196px] sm:h-72 group relative overflow-hidden"
              >
                <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-bg-orange/20 rounded-full group-hover:scale-150 transition-transform duration-500" />
                <div className="relative z-10 space-y-3 w-full">
                  <div className="flex justify-between items-start gap-2">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-bg-soft group-hover:bg-primary-orange flex items-center justify-center transition-colors shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6 text-ink group-hover:text-white transition-colors" />
                    </div>
                    {pct > 0 && (
                      <span className="text-[10px] font-black bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                        {pct}% цээжилсэн
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="text-[9px] font-black text-primary-orange uppercase tracking-widest block mb-0.5">Ангилал</span>
                    <h3 className="text-xl sm:text-2xl font-black text-ink leading-tight">{cat}</h3>
                  </div>
                  
                  <div className="pt-1 sm:pt-2 space-y-1.5 text-xs text-ink/60 font-bold w-full relative z-20 tabular-nums">
                    <div className="flex justify-between">
                      <span>Нийт үг:</span>
                      <span className="text-ink font-black">{totalCount} үг</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Цээжилсэн / Бэлтгэл:</span>
                      <span className="text-emerald-600 font-extrabold">{masteredCount} <span className="text-ink/30">/</span> <span className="text-blue-600">{learningCount}</span></span>
                    </div>
                    <div className="w-full bg-bg-soft h-1.5 rounded-full overflow-hidden mt-1.5">
                      <div className="bg-primary-orange h-full rounded-full transition-all duration-300" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>
                <div className="relative z-10 flex items-center justify-between w-full pt-3">
                   <p className="text-[10px] text-muted-light font-black uppercase tracking-wider">HSK {profile?.selectedLevel || 1} Түвшин</p>
                   <ChevronRight className="w-5 h-5 text-muted-light group-hover:text-primary-orange group-hover:translate-x-1 transition-all" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4 sm:space-y-8">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-6">
        <button 
          onClick={() => setSelectedCategory(null)}
          className="flex items-center gap-2.5 text-xs sm:text-sm font-black text-muted hover:text-primary-orange transition-colors uppercase tracking-widest group self-start min-h-[44px]"
        >
          <div className="w-10 h-10 rounded-full bg-white border border-border-sub flex items-center justify-center group-hover:border-primary-orange shrink-0">
            <ChevronLeft className="w-5 h-5" />
          </div>
          Буцах
        </button>
        <div className="grid grid-cols-2 sm:flex bg-white p-1.5 rounded-2xl border border-border-sub shadow-sm w-full sm:w-auto">
          <button 
            onClick={() => setMode('flashcard')}
            className={`sm:px-8 py-2.5 min-h-[44px] rounded-xl font-black text-xs uppercase tracking-widest transition-all ${mode === 'flashcard' ? 'bg-primary-orange text-white shadow-md' : 'text-muted hover:bg-bg-soft'}`}
          >
            Цээжлэх
          </button>
          <button 
            onClick={() => setMode('practice')}
            className={`sm:px-8 py-2.5 min-h-[44px] rounded-xl font-black text-xs uppercase tracking-widest transition-all ${mode === 'practice' ? 'bg-primary-orange text-white shadow-md' : 'text-muted hover:bg-bg-soft'}`}
          >
            Дасгал
          </button>
        </div>
      </div>

      {filteredWords.length > 0 && (
        <div className="bg-white px-4 py-3 sm:px-6 sm:py-4 rounded-2xl sm:rounded-3xl border border-border-sub flex flex-wrap justify-between items-center gap-2 sm:gap-4 text-xs font-bold text-ink/70 tabular-nums">
          <div className="flex items-center gap-2">
            <span className="text-primary-orange">📖</span>
            <span className="text-ink font-extrabold">{selectedCategory}</span>
            <span className="text-ink/20">|</span>
            <span>Нийт: <span className="text-ink font-black">{filteredWords.length} үг</span></span>
          </div>
          <div className="flex items-center gap-2">
            <span>Үг <span className="text-primary-orange font-black">{index + 1} / {filteredWords.length}</span></span>
            <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full text-[10px] uppercase">
              №{(filteredWords[index]?.id || '').split('-').pop()}
            </span>
          </div>
        </div>
      )}

      {mode === 'flashcard' ? (
        <div className="space-y-5 sm:space-y-10">
          {/* Navigation Bar */}
          <div className="bg-white p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl border border-border-sub shadow-sm flex flex-col gap-3 sm:gap-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
              {/* Top on mobile: Jump counter & direct input */}
              <div className="flex items-center gap-2.5 justify-between sm:justify-center w-full md:w-auto md:order-2">
                <span className="text-xs sm:text-base font-black text-ink select-none bg-bg-soft px-3.5 py-2 rounded-xl border border-border-sub tabular-nums whitespace-nowrap">
                  {index + 1} / {filteredWords.length}
                </span>
                
                {/* Jump input */}
                <form onSubmit={handleJumpSubmit} className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={1}
                    max={filteredWords.length}
                    value={jumpVal}
                    id="vocab-jump-input"
                    onChange={(e) => setJumpVal(e.target.value)}
                    placeholder="Дугаар"
                    className="w-20 h-10 px-2 text-center text-base sm:text-xs font-black border border-border-sub focus:border-primary-orange focus:outline-none rounded-xl bg-bg-soft text-ink"
                  />
                  <button
                    type="submit"
                    id="vocab-jump-submit"
                    className="h-10 px-3.5 text-[11px] font-black uppercase tracking-wider bg-ink text-white rounded-xl hover:opacity-90 active:scale-95 transition-all whitespace-nowrap"
                  >
                    Орох
                  </button>
                </form>
              </div>

              {/* Left + Right Jump Groups: crisp 6-column row on mobile */}
              <div className="grid grid-cols-6 md:flex items-center gap-1.5 w-full md:w-auto md:order-1">
                <button
                  type="button"
                  id="vocab-minus-100"
                  onClick={() => handleJump(-100)}
                  disabled={index === 0}
                  className="h-10 md:h-auto md:px-3.5 md:py-2 text-xs font-black rounded-xl border border-border-sub text-muted hover:border-primary-orange hover:text-primary-orange disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  -100
                </button>
                <button
                  type="button"
                  id="vocab-minus-10"
                  onClick={() => handleJump(-10)}
                  disabled={index === 0}
                  className="h-10 md:h-auto md:px-3.5 md:py-2 text-xs font-black rounded-xl border border-border-sub text-muted hover:border-primary-orange hover:text-primary-orange disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  -10
                </button>
                <button
                  type="button"
                  id="vocab-minus-1"
                  onClick={() => handleJump(-1)}
                  disabled={index === 0}
                  className="h-10 md:h-auto md:px-4 md:py-2 text-xs font-black rounded-xl border border-border-sub text-muted hover:border-primary-orange hover:text-primary-orange disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  -1
                </button>
                <button
                  type="button"
                  id="vocab-plus-1"
                  onClick={() => handleJump(1)}
                  disabled={index === filteredWords.length - 1}
                  className="h-10 md:hidden text-xs font-black rounded-xl border border-border-sub text-muted hover:border-primary-orange hover:text-primary-orange disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  +1
                </button>
                <button
                  type="button"
                  id="vocab-plus-10"
                  onClick={() => handleJump(10)}
                  disabled={index === filteredWords.length - 1}
                  className="h-10 md:hidden text-xs font-black rounded-xl border border-border-sub text-muted hover:border-primary-orange hover:text-primary-orange disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  +10
                </button>
                <button
                  type="button"
                  id="vocab-plus-100"
                  onClick={() => handleJump(100)}
                  disabled={index === filteredWords.length - 1}
                  className="h-10 md:hidden text-xs font-black rounded-xl border border-border-sub text-muted hover:border-primary-orange hover:text-primary-orange disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  +100
                </button>
              </div>

              {/* Desktop Right Group */}
              <div className="hidden md:flex items-center gap-1.5 md:order-3">
                <button
                  type="button"
                  onClick={() => handleJump(1)}
                  disabled={index === filteredWords.length - 1}
                  className="px-4 py-2 text-xs font-black rounded-xl border border-border-sub text-muted hover:border-primary-orange hover:text-primary-orange disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  +1
                </button>
                <button
                  type="button"
                  onClick={() => handleJump(10)}
                  disabled={index === filteredWords.length - 1}
                  className="px-3.5 py-2 text-xs font-black rounded-xl border border-border-sub text-muted hover:border-primary-orange hover:text-primary-orange disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  +10
                </button>
                <button
                  type="button"
                  onClick={() => handleJump(100)}
                  disabled={index === filteredWords.length - 1}
                  className="px-3.5 py-2 text-xs font-black rounded-xl border border-border-sub text-muted hover:border-primary-orange hover:text-primary-orange disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  +100
                </button>
              </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="w-full bg-bg-soft h-2 rounded-full overflow-hidden select-none">
              <div
                className="h-full bg-primary-orange transition-all duration-300 rounded-full"
                style={{ width: `${((index + 1) / filteredWords.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Flashcard Surface — fluid min-height so mobile text never overlaps controls */}
          <div className="relative cursor-pointer group" onClick={() => setShowTranslation(!showTranslation)}>
            <AnimatePresence mode="wait">
              <motion.div
                key={index + (showTranslation ? 'back' : 'front')}
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                className="w-full min-h-[290px] sm:min-h-[360px] bg-white rounded-3xl sm:rounded-[40px] border-2 border-border-sub shadow-xl flex flex-col justify-between p-4 sm:p-8 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1.5 sm:h-2 bg-bg-orange/20">
                  <div className="h-full bg-primary-orange transition-all" style={{ width: `${((index + 1) / filteredWords.length) * 100}%` }} />
                </div>

                {/* Top row: Mastery badge + quick tools */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <MasteryBadge status={masteryData[filteredWords[index].id]?.status || 'new'} />
                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    <button 
                      onClick={() => setActiveStrokeHanzi(filteredWords[index].character)}
                      className="w-11 h-11 sm:w-12 sm:h-12 bg-white text-ink border-2 border-ink hover:bg-ink hover:text-white rounded-full flex items-center justify-center shadow-sm transition-all active:scale-95"
                      title="Ханз зурах дараалал"
                    >
                      <PenTool className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                    <button 
                      onClick={() => playAudio(filteredWords[index].character)}
                      className="w-11 h-11 sm:w-12 sm:h-12 bg-primary-orange text-white rounded-full flex items-center justify-center shadow-md transition-all active:scale-95"
                      title="Дуудлага сонсох"
                    >
                      <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                </div>

                {/* Card Center Content */}
                <div className="flex-1 flex flex-col items-center justify-center text-center py-4 sm:py-6">
                  {!showTranslation ? (
                    <>
                      <h2 className={`font-black text-ink mb-2 tracking-tight ${
                        filteredWords[index].character.length === 1
                          ? 'text-7xl sm:text-9xl'
                          : filteredWords[index].character.length === 2
                            ? 'text-5xl sm:text-8xl'
                            : filteredWords[index].character.length === 3
                              ? 'text-4xl sm:text-7xl'
                              : 'text-3xl sm:text-6xl'
                      }`}>
                        {filteredWords[index].character}
                      </h2>
                      <p className="text-xl sm:text-3xl font-bold text-primary-orange">{filteredWords[index].pinyin}</p>
                    </>
                  ) : (
                    <div className="space-y-3 sm:space-y-4 max-w-xl mx-auto w-full">
                      <h3 className={`font-black text-primary-orange ${
                        filteredWords[index].character.length === 1
                          ? 'text-4xl sm:text-6xl'
                          : filteredWords[index].character.length === 2
                            ? 'text-3xl sm:text-5xl'
                            : 'text-2xl sm:text-4xl'
                      }`}>
                        {filteredWords[index].character}
                      </h3>
                      <h2 className="text-xl sm:text-3xl font-black text-ink leading-tight">
                        {filteredWords[index].translation}
                      </h2>

                      {/* Example sentence with Mongolian explanation */}
                      {(() => {
                        const cur = filteredWords[index];
                        const examples = cur ? getWordExamples(cur.character, cur.pinyin, cur.translation) : [];
                        if (!examples || examples.length === 0) return null;
                        return (
                          <div 
                            className="mt-2 text-left space-y-2 w-full"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="flex items-center justify-between text-[11px] font-black text-primary-orange uppercase tracking-wider px-1">
                              <span className="flex items-center gap-1">
                                <BookOpen className="w-3.5 h-3.5" />
                                Жишээ хэрэглээ ({Math.min(examples.length, 2)}):
                              </span>
                            </div>

                            <div className="space-y-2">
                              {examples.slice(0, 2).map((ex, exIdx) => (
                                <div
                                  key={exIdx}
                                  className="p-3 bg-[#FAF6F0] rounded-2xl border border-border-sub space-y-1 shadow-2xs"
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <span className="text-sm sm:text-base font-bold text-ink font-serif leading-snug">
                                      {ex.chinese}
                                    </span>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        playAudio(ex.chinese);
                                      }}
                                      className="w-8 h-8 hover:bg-red-100 rounded-lg text-primary-orange flex items-center justify-center transition-colors shrink-0"
                                      title="Өгүүлбэр сонсох"
                                    >
                                      <Volume2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                  <div className="text-xs font-semibold text-primary-orange">
                                    {ex.pinyin}
                                  </div>
                                  <div className="text-xs sm:text-sm text-ink/80 font-medium leading-relaxed bg-white p-2 rounded-xl border border-border-sub/70">
                                    🇲🇳 {ex.mongolian}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>

                {/* Hint footer */}
                <div className="text-center text-[10px] font-bold text-ink/35 uppercase tracking-wider">
                  Карт дээр дарж эргүүлнэ үү
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-3 sm:gap-8 w-full max-w-md mx-auto">
            <button onClick={handlePrev} className="w-14 h-14 sm:w-20 sm:h-20 flex items-center justify-center bg-white rounded-2xl sm:rounded-3xl border-2 border-border-sub hover:border-primary-orange hover:text-primary-orange transition-all shrink-0 active:scale-95">
              <ChevronLeft className="w-7 h-7 sm:w-10 sm:h-10" />
            </button>
            <button 
              onClick={() => setShowTranslation(!showTranslation)}
              className="flex-1 sm:flex-none sm:px-12 h-14 sm:h-20 bg-primary-orange text-white font-black uppercase tracking-widest text-xs rounded-2xl sm:rounded-3xl shadow-xl hover:opacity-90 transition-all active:scale-95"
            >
              {showTranslation ? 'Ханз' : 'Утга'}
            </button>
            <button onClick={handleNext} className="w-14 h-14 sm:w-20 sm:h-20 flex items-center justify-center bg-white rounded-2xl sm:rounded-3xl border-2 border-border-sub hover:border-primary-orange hover:text-primary-orange transition-all shrink-0 active:scale-95">
              <ChevronRight className="w-7 h-7 sm:w-10 sm:h-10" />
            </button>
          </div>
        </div>
      ) : (
        <PracticeMode words={filteredWords} allLevelWords={rawLevelData} onResult={onPractiseResult} onRetry={() => setIndex(0)} />
      )}

      {/* Stroke Order Drawing Modal */}
      <AnimatePresence>
        {activeStrokeHanzi && (
          <StrokeOrderModal
            initialHanzi={activeStrokeHanzi}
            onClose={() => setActiveStrokeHanzi(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function MasteryBadge({ status }: { status: string }) {
  const colors = {
    new: 'bg-[#F3EDE3] text-ink border-border-sub',
    learning: 'bg-ink text-white border-ink',
    mastered: 'bg-red-50 text-primary-orange border-red-200'
  };
  const labels = { new: 'Шинэ', learning: 'Уншиж байна', mastered: 'Цээжилсэн' };
  
  return (
    <div className={`px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border inline-block ${colors[status as keyof typeof colors]}`}>
      {labels[status as keyof typeof labels]}
    </div>
  );
}

function PracticeMode({ words, allLevelWords, onResult, onRetry }: { words: any[], allLevelWords: any[], onResult: (id: string, correct: boolean) => void, onRetry: () => void }) {
  const [practiceWords] = useState(() => [...words]);
  const [index, setIndex] = useState(0);
  const [options, setOptions] = useState<any[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [lives, setLives] = useState(5);
  const [gameOver, setGameOver] = useState(false);
  const [sessionFinished, setSessionFinished] = useState(false);

  const currentWord = practiceWords[index];

  useEffect(() => {
    if (!practiceWords || practiceWords.length === 0) return;
    if (index >= practiceWords.length) {
      setSessionFinished(true);
      return;
    }
    const correct = practiceWords[index];
    const pool = allLevelWords.length > 4 ? allLevelWords.filter(w => w.id !== correct.id) : practiceWords.filter(w => w.id !== correct.id);
    
    // Pick 3 random distractors efficiently instead of sorting the whole pool
    const wrongs: any[] = [];
    if (pool.length > 0) {
      const wrongsCount = Math.min(3, pool.length);
      const chosenIndices = new Set<number>();
      while (chosenIndices.size < wrongsCount) {
        const randIdx = Math.floor(Math.random() * pool.length);
        chosenIndices.add(randIdx);
      }
      chosenIndices.forEach(idx => {
        wrongs.push(pool[idx]);
      });
    }

    setOptions([correct, ...wrongs].sort(() => 0.5 - Math.random()));
  }, [index, practiceWords]);

  const handleSelect = (idx: number) => {
    if (selected !== null || gameOver || sessionFinished) return;
    setSelected(idx);
    const correct = options[idx].id === currentWord.id;
    setIsCorrect(correct);
    onResult(currentWord.id, correct);
    if (!correct) setLives(l => l - 1);
  };

  if (gameOver || lives <= 0) return (
    <div className="bg-white p-8 sm:p-12 rounded-3xl sm:rounded-[40px] text-center space-y-5 sm:space-y-6 border border-border-sub">
      <div className="text-5xl sm:text-6xl">💔</div>
      <h2 className="text-2xl sm:text-3xl font-black">Амь дууслаа</h2>
      <button onClick={() => { setLives(5); setIndex(0); setGameOver(false); }} className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 bg-primary-orange text-white rounded-2xl font-bold">Дахин оролдох</button>
    </div>
  );

  if (sessionFinished) return (
    <div className="bg-white p-8 sm:p-12 rounded-3xl sm:rounded-[40px] text-center space-y-5 sm:space-y-6 border border-border-sub">
      <div className="text-5xl sm:text-6xl">🎉</div>
      <h2 className="text-2xl sm:text-3xl font-black">Маш сайн!</h2>
      <button onClick={() => { setIndex(0); setSessionFinished(false); onRetry(); }} className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 bg-ink text-white rounded-2xl font-bold">Дахин эхлэх</button>
    </div>
  );

  return (
    <div className="bg-white p-5 sm:p-12 rounded-3xl sm:rounded-[40px] border-2 border-border-sub shadow-xl space-y-6 sm:space-y-10 text-center">
      <div className="flex justify-center gap-2">
        {[...Array(5)].map((_, i) => (
          <Heart key={i} className={`w-6 h-6 ${i < lives ? 'text-red-500 fill-red-500' : 'text-ink/10'}`} />
        ))}
      </div>
      <h2 className={`font-black text-ink tracking-tight ${
        (currentWord?.character?.length || 1) === 1
          ? 'text-6xl sm:text-8xl'
          : (currentWord?.character?.length || 1) === 2
            ? 'text-4xl sm:text-7xl'
            : (currentWord?.character?.length || 1) === 3
              ? 'text-3xl sm:text-6xl'
              : 'text-2xl sm:text-5xl'
      }`}>
        {currentWord.character}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            disabled={selected !== null}
            className={`p-4 sm:p-6 min-h-[54px] rounded-2xl border-2 font-bold text-sm sm:text-base transition-all active:scale-[0.98] ${
              selected === i 
                ? (isCorrect ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-red-500 border-red-500 text-white')
                : (selected !== null && opt.id === currentWord.id ? 'bg-emerald-50 border-emerald-500 text-emerald-600' : 'bg-bg-soft border-border-sub text-ink hover:border-muted')
            }`}
          >
            {opt.translation}
          </button>
        ))}
      </div>
      {selected !== null && (
        <button onClick={() => { setIndex(i => i + 1); setSelected(null); }} className="w-full sm:w-auto min-h-[48px] px-12 py-4 bg-ink text-white rounded-2xl font-black active:scale-95 transition-transform">Дараагийнх</button>
      )}
    </div>
  );
}
