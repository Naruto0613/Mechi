import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useUser } from '../../hooks/useUser';
import { User as UserIcon, LogOut, CreditCard, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const { profile, logout } = useAuth();
  const { isActive } = useUser();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isGuest = !profile || profile.uid === 'guest' || profile.displayName === 'Зочин';
  const hasPaid = isActive;

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-border-sub sticky top-0 z-50">
      <div className="container mx-auto px-3 sm:px-4 h-14 sm:h-20 flex items-center justify-between max-w-6xl gap-2">
        <div className="flex items-center gap-3 sm:gap-6 min-w-0">
          <Link 
            to={location.pathname === '/dashboard' ? "/dashboard" : "/"} 
            className="flex items-center group shrink-0 min-h-[44px]"
            aria-label="Mechi"
          >
            <motion.img 
              whileHover={{ scale: 1.03 }}
              src="/assets/aistudio/Group_2085663029_bf578c6a.png"
              alt="Mechi"
              className="h-7 sm:h-9 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </Link>

          {!isGuest && (
            <Link 
              to="/dictionary" 
              className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all whitespace-nowrap shrink-0 ${
                location.pathname === '/dictionary'
                  ? 'bg-ink text-white shadow-sm'
                  : 'text-ink/70 hover:text-ink hover:bg-bg-soft'
              }`}
              title="Хятад-Монгол толь бичиг ба ханз зуралт"
            >
              <BookOpen className="w-4 h-4" />
              <span>Толь бичиг</span>
            </Link>
          )}

          {!isGuest && !hasPaid && (
            <Link 
              to="/payment" 
              className="hidden lg:flex items-center gap-2 px-3 py-1 bg-zinc-100 text-zinc-700 rounded-full text-[10px] font-black uppercase tracking-wider border border-zinc-200 hover:bg-red-50 hover:text-[#C80510] hover:border-red-200 transition-colors whitespace-nowrap shrink-0"
            >
              <span className="w-1.5 h-1.5 bg-[#F20815] rounded-full" /> Идэвхгүй (15,000₮)
            </Link>
          )}

          {!isGuest && hasPaid && profile?.isTrial && (
            <Link
              to="/payment"
              className="hidden lg:flex items-center gap-2 px-3 py-1 bg-red-50 text-[#B91C1C] rounded-full text-[10px] font-black uppercase tracking-wider border border-red-200 hover:bg-red-100 transition-all shadow-sm whitespace-nowrap shrink-0"
              title="Үнэгүй туршилтын хугацаа 1 өдөр. Энд дарж сунгана уу."
            >
              <span className="w-1.5 h-1.5 bg-[#F20815] rounded-full animate-pulse" /> ТУРШИЛТЫН ЭРХ (1 ӨДӨР)
            </Link>
          )}

          {!isGuest && hasPaid && !profile?.isTrial && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-wider border border-emerald-200 whitespace-nowrap shrink-0">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> PREMIUM ИДЭВХТЭЙ
            </div>
          )}
        </div>

        <nav className="flex items-center gap-2 sm:gap-6 shrink-0">
          {!isGuest && (
            <div className="flex items-center gap-2.5 sm:gap-6 text-xs sm:text-sm font-black tabular-nums">
              <div className="flex items-center gap-1 text-[#D90410]" title={`${profile?.currentStreak || 0} хоног дараалсан streak`}>
                <span className="text-sm sm:text-xl">🔥</span>
                <span>{profile?.currentStreak || 0}<span className="hidden sm:inline"> хоног</span></span>
              </div>
              <div className="flex items-center gap-1 text-ink" title={`${profile?.totalXp || 0} XP`}>
                <span className="text-sm sm:text-xl">💎</span>
                <span>{profile?.totalXp || 0}<span className="hidden sm:inline"> XP</span></span>
              </div>
              <div className="px-2 sm:px-4 py-1 sm:py-1.5 bg-bg-soft border border-border-sub rounded-full text-[10px] sm:text-xs font-black text-muted uppercase tracking-wider whitespace-nowrap" title={`HSK ${profile?.selectedLevel || 1} Түвшин`}>
                <span>HSK </span><span className="text-primary-orange">{profile?.selectedLevel || 1}</span>
              </div>
            </div>
          )}
          
          <div className="h-8 sm:h-10 w-px bg-border-sub hidden sm:block" />
          
          {isGuest ? (
            <div className="flex items-center gap-1.5 sm:gap-3">
              <Link 
                to="/login"
                className="px-3 sm:px-5 py-2 sm:py-2.5 min-h-[40px] flex items-center rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-wider text-muted hover:text-ink hover:bg-bg-soft transition-all whitespace-nowrap"
              >
                Нэвтрэх
              </Link>
              <Link 
                to="/signup"
                className="px-3.5 sm:px-5 py-2 sm:py-2.5 min-h-[40px] flex items-center bg-primary-orange text-white rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-wider hover:opacity-90 shadow-lg shadow-red-100 transition-all whitespace-nowrap"
              >
                Бүртгүүлэх
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-1 sm:gap-3">
              {(!hasPaid || profile?.isTrial) && (
                <Link 
                  to="/payment" 
                  className="hidden md:flex items-center gap-2 px-4 py-2.5 bg-[#F20815] hover:bg-[#D40612] text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-red-100 whitespace-nowrap"
                >
                  <CreditCard className="w-4 h-4" />
                  {profile?.isTrial ? 'Эрх сунгах (15,000₮)' : 'Эрх нээх (15,000₮)'}
                </Link>
              )}
              <Link 
                to="/profile" 
                className="hidden md:flex w-10 h-10 items-center justify-center hover:bg-bg-soft rounded-full transition-colors text-ink"
                title="Миний Профайл"
              >
                <UserIcon className="w-5 h-5" />
              </Link>
              <button 
                onClick={handleLogout}
                className="w-10 h-10 flex items-center justify-center hover:bg-red-50 rounded-full transition-colors text-red-500"
                title="Системээс гарах"
                aria-label="Системээс гарах"
              >
                <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
