import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Trophy, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="space-y-12 md:space-y-24 py-4 sm:py-8 md:py-12">
      <section className="flex flex-col md:flex-row items-center gap-8 md:gap-12 pt-2 md:pt-8">
        <div className="flex-1 space-y-5 md:space-y-10 text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[2.15rem] sm:text-6xl md:text-7xl font-black text-ink leading-[1.15] tracking-tight"
          >
            Хятад хэлийг <br />
            <span className="text-primary-orange">сонирхолтойгоор</span> сур
          </motion.h1>
          <p className="text-sm sm:text-xl text-muted max-w-xl mx-auto md:mx-0 leading-relaxed font-semibold px-1 sm:px-0">
            HSK шалгалтанд бэлдэх хамгийн хялбар, үр дүнтэй арга. Монгол хэлээр тайлбарласан хичээлүүд, тоглоом хэлбэрийн дасгалууд.
          </p>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-3 sm:gap-4 w-full sm:w-auto pt-1">
            <Link 
              to="/signup" 
              className="w-full sm:w-auto bg-primary-orange hover:opacity-90 text-white px-7 sm:px-10 py-4 sm:py-5 min-h-[52px] rounded-2xl sm:rounded-[2rem] font-bold text-base sm:text-lg shadow-xl shadow-red-100 flex items-center justify-center gap-3 group transition-all active:scale-[0.98]"
            >
              Одоо эхлэх <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/login" 
              className="w-full sm:w-auto bg-white hover:bg-bg-soft text-ink border border-border-sub hover:border-ink/30 px-7 sm:px-8 py-4 sm:py-5 min-h-[52px] rounded-2xl sm:rounded-[2rem] font-bold text-base sm:text-lg shadow-sm flex items-center justify-center transition-all active:scale-[0.98]"
            >
              Нэвтрэх
            </Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center w-full mt-4 md:mt-0">
          <motion.div 
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-48 h-48 sm:w-80 sm:h-80 bg-[#F3EDE3] rounded-[2rem] sm:rounded-[3rem] rotate-6 flex items-center justify-center p-4 sm:p-8 relative border border-border-sub shadow-sm"
          >
            <div className="w-full h-full bg-white rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl flex flex-col items-center justify-center gap-1 -rotate-6 border border-border-sub/60">
              <span className="text-6xl sm:text-8xl font-black text-primary-orange leading-none">汉</span>
              <span className="text-[11px] sm:text-sm font-extrabold tracking-widest uppercase text-ink/50 mt-1.5 sm:mt-2">HSK 1–6</span>
            </div>
            <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-14 h-14 sm:w-24 sm:h-24 bg-primary-orange rounded-[1rem] sm:rounded-[1.5rem] flex items-center justify-center text-white text-2xl sm:text-4xl font-black shadow-lg border-2 sm:border-4 border-white">
              字
            </div>
            <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 px-3 py-1.5 sm:px-4 sm:py-2.5 bg-ink rounded-2xl flex items-center gap-1.5 text-white text-xs sm:text-sm font-black shadow-lg border-2 sm:border-4 border-white -rotate-6">
              <span className="text-primary-orange">●</span>
              <span>hàn yǔ</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white p-5 sm:p-8 rounded-3xl sm:rounded-[2rem] border border-border-sub hover:border-red-200 shadow-sm hover:shadow-md transition-all group flex sm:block items-start gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-50 rounded-2xl flex items-center justify-center text-xl sm:text-2xl sm:mb-6 shrink-0 group-hover:scale-110 transition-transform">
            📖
          </div>
          <div>
            <h3 className="text-base sm:text-xl font-bold mb-1 sm:mb-2 text-ink">Бүрэн Хөтөлбөр</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed font-semibold">HSK 1-ээс 6 хүртэлх бүх түвшний үгсийн сан, дүрэм, сонсголын дасгалууд.</p>
          </div>
        </div>
        <div className="bg-white p-5 sm:p-8 rounded-3xl sm:rounded-[2rem] border border-border-sub hover:border-ink/25 shadow-sm hover:shadow-md transition-all group flex sm:block items-start gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#F3EDE3] rounded-2xl flex items-center justify-center text-xl sm:text-2xl sm:mb-6 shrink-0 group-hover:scale-110 transition-transform">
            💎
          </div>
          <div>
            <h3 className="text-base sm:text-xl font-bold mb-1 sm:mb-2 text-ink">XP ба Оноо</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed font-semibold">Дасгалаа ажиллаад XP цуглуулж, өөрийн ахиц дэвшлээ хянаарай.</p>
          </div>
        </div>
        <div className="bg-white p-5 sm:p-8 rounded-3xl sm:rounded-[2rem] sm:col-span-2 md:col-span-1 border border-border-sub hover:border-red-200 shadow-sm hover:shadow-md transition-all group flex sm:block items-start gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-ink rounded-2xl flex items-center justify-center text-xl sm:text-2xl sm:mb-6 shrink-0 group-hover:scale-110 transition-transform">
            🏆
          </div>
          <div>
            <h3 className="text-base sm:text-xl font-bold mb-1 sm:mb-2 text-ink">Жишиг Шалгалт</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed font-semibold">Бодит HSK шалгалтын хэлбэрээр өөрийгөө сорьж, бэлэн болоорой.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
