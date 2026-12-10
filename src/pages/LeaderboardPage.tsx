import { useEffect, useState } from 'react';
import { getWeeklyLeaderboard } from '../lib/db';
import { motion } from 'framer-motion';
import { Trophy, ChevronLeft, Medal, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LeaderboardPage() {
  const [leaders, setLeaders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const data = await getWeeklyLeaderboard(20);
        setLeaders(data);
      } catch (error) {
        console.error('Leaderboard error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaders();
  }, []);

  return (
    <div className="max-w-xl mx-auto space-y-5 sm:space-y-8">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
          <Link 
            to="/dashboard"
            className="w-11 h-11 rounded-full border border-border-sub bg-white flex items-center justify-center hover:border-primary-orange transition-colors shrink-0"
            aria-label="Буцах"
          >
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-ink tracking-tight truncate">
            Лидерүүд
          </h1>
        </div>
        <div className="bg-primary-orange/10 text-primary-orange px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-black uppercase tracking-wider sm:tracking-widest border border-primary-orange/20 shrink-0">
          Энэ долоо хоног
        </div>
      </div>

      <div className="bg-white rounded-3xl sm:rounded-[32px] border border-border-sub shadow-xl overflow-hidden min-h-[320px] sm:min-h-[400px]">
        {loading ? (
          <div className="h-80 sm:h-96 flex flex-col items-center justify-center gap-4">
            <div className="w-12 h-12 border-4 border-primary-orange border-t-transparent rounded-full animate-spin" />
            <p className="text-ink/40 font-bold uppercase tracking-widest text-xs sm:text-sm">Ачаалж байна...</p>
          </div>
        ) : leaders.length === 0 ? (
          <div className="p-12 sm:p-20 text-center space-y-4">
            <div className="text-4xl">🌵</div>
            <p className="text-ink/60 font-medium text-sm sm:text-base">Одоогоор оноо цуглуулсан суралцагч алга.</p>
          </div>
        ) : (
          <div className="divide-y divide-border-sub/50">
            {leaders.map((leader, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex items-center gap-3.5 sm:gap-6 p-4 sm:p-6 transition-all ${
                  index === 0 ? 'bg-red-50/40' : index < 3 ? 'bg-[#FAF6F0]' : 'hover:bg-bg-soft'
                }`}
              >
                <div className="w-8 sm:w-10 flex justify-center shrink-0">
                  {index < 3 ? (
                    <Medal className={`w-7 h-7 sm:w-8 sm:h-8 ${
                      index === 0 ? 'text-primary-orange drop-shadow-sm' : 
                      index === 1 ? 'text-ink/70' : 
                      'text-ink/40'
                    }`} />
                  ) : (
                    <span className="font-sans font-black text-base sm:text-lg text-ink/30 tabular-nums">#{index + 1}</span>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-ink text-sm sm:text-base flex items-center gap-2 min-w-0">
                    <span className="truncate">{leader.displayName || 'Нууцлаг суралцагч'}</span>
                    {index === 0 && <span className="text-[10px] sm:text-xs bg-ink text-white px-2 py-0.5 rounded-md font-black shrink-0">KING</span>}
                  </h3>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-[10px] text-ink/40 font-black uppercase tracking-widest">Долоо хоногийн XP</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-lg sm:text-xl font-black text-primary-orange tabular-nums">+{leader.weeklyXp}</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-bg-soft p-6 sm:p-8 rounded-3xl sm:rounded-[32px] border border-border-sub text-center space-y-2">
        <Trophy className="w-8 h-8 text-primary-orange mx-auto mb-2" />
        <h4 className="font-bold text-ink text-sm sm:text-base">Даваа гарагийн 00:00 цагт шинэчлэгдэнэ</h4>
        <p className="text-xs sm:text-sm text-ink/60 font-medium">Шилдэг 3-т орж тусгай тэмдэг аваарай!</p>
      </div>
    </div>
  );
}
