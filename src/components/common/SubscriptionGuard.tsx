import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUser } from '../../hooks/useUser';
import { CreditCard, Gift } from 'lucide-react';
import GiftCardRedeemBox from '../GiftCardRedeemBox';

interface SubscriptionGuardProps {
  children: React.ReactNode;
}

export default function SubscriptionGuard({ children }: SubscriptionGuardProps) {
  const { profile } = useAuth();
  const { isActive, expiryDate } = useUser();
  const [showGiftBox, setShowGiftBox] = useState(false);

  // If loading or somehow profile is null
  if (!profile) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center" id="subscription-guard-loading">
        <div className="w-12 h-12 border-4 border-primary-orange border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Calculate days remaining
  let countdownText = '';
  if (isActive && expiryDate) {
    const diffMs = expiryDate - Date.now();
    if (profile?.isTrial) {
      const totalMinutes = Math.max(0, Math.floor(diffMs / (1000 * 60)));
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      countdownText = `Туршилт ${hours > 0 ? `${hours} цаг ` : ''}${minutes} минут үлдлээ`;
    } else {
      const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      if (diffDays > 0) {
        countdownText = `Хандалт ${diffDays} өдрийн дараа дуусна`;
      } else {
        countdownText = 'Хандалт өнөөдөр дуусна';
      }
    }
  }

  // Locked Content Overlay
  if (!isActive) {
    const isAbuseFailed = profile?.trialEligibilityCheckFailed === true;

    return (
      <div className="relative min-h-[75vh] flex flex-col items-center justify-center p-4" id="subscription-locked-overlay">
        {/* Background visual container blurred */}
        <div className="absolute inset-0 filter blur-[12px] opacity-10 pointer-events-none select-none overflow-hidden">
          {children}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 w-full max-w-md mx-auto py-8 px-5 sm:py-12 sm:px-8 bg-white/95 rounded-3xl sm:rounded-[3rem] border border-border-sub shadow-2xl flex flex-col items-center text-center space-y-5 sm:space-y-6 backdrop-blur-sm"
        >
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-red-50 border border-red-100 rounded-full flex items-center justify-center text-2xl sm:text-3xl shadow-sm">
            🔒
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            {isAbuseFailed ? (
              <>
                <h2 className="text-lg sm:text-2xl font-black text-ink leading-snug">
                  Туршилтын хугацаа ашиглах боломжгүй
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-ink/70 leading-relaxed">
                  Таны төхөөрөмж эсвэл и-мэйл хаяг аль хэдийн туршилтын хугацаа ашигласан байна. Хандалт авахын тулд төлбөр төлнө үү.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-lg sm:text-2xl font-black text-ink leading-snug">
                  Үргэлжлүүлэн суралцахын тулд хандалт авна уу
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-ink/50">
                  Таны суралцах эрх идэвхгүй байна. 1 сарын эрх нээн сургалтаа үргэлжлүүлнэ үү.
                </p>
              </>
            )}
          </div>

          {!isAbuseFailed && (
            <div className="p-4 w-full bg-[#FAF6F0] border border-border-sub rounded-2xl flex justify-between items-center px-5">
              <span className="font-bold text-ink/60 text-xs sm:text-sm">Хандалтын үнэ</span>
              <span className="text-lg sm:text-xl font-black text-primary-orange">15,000₮</span>
            </div>
          )}

          <div className="w-full space-y-3">
            <Link
              to="/payment"
              className="w-full min-h-[48px] py-3.5 bg-primary-orange text-white rounded-2xl font-bold text-sm shadow-xl flex items-center justify-center gap-2 hover:opacity-95 transition-all outline-none"
            >
              <CreditCard className="w-5 h-5" />
              <span>Төлбөр төлөх</span>
            </Link>

            <button
              type="button"
              onClick={() => setShowGiftBox((v) => !v)}
              className="w-full min-h-[44px] py-3 bg-bg-soft hover:bg-red-50 text-ink border border-border-sub rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Gift className="w-4 h-4 text-primary-orange" />
              <span>{showGiftBox ? 'Хаах' : 'Бэлгийн карттай юу? Код оруулах'}</span>
            </button>
          </div>

          {showGiftBox && <GiftCardRedeemBox compact />}
        </motion.div>
      </div>
    );
  }

  // Active state -> render children normally, status check can also show up here optionally
  return (
    <div className="space-y-3.5 sm:space-y-4" id="subscription-active-view">
      {isActive && expiryDate && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6 sm:py-3 border rounded-2xl text-[11px] sm:text-xs font-black ${
            profile?.isTrial 
              ? 'bg-red-50 border-red-100 text-[#991B1B]' 
              : 'bg-emerald-50 border-emerald-100 text-emerald-800'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full animate-pulse shrink-0 ${profile?.isTrial ? 'bg-[#F20815]' : 'bg-emerald-500'}`} />
            <span className="uppercase tracking-wider">
              {profile?.isTrial ? '1 өдрийн үнэгүй туршилт' : 'Эрх: Идэвхтэй (Premium)'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-mono tabular-nums">
            <span>⏱</span>
            <span>{countdownText}</span>
          </div>
        </motion.div>
      )}
      {children}
    </div>
  );
}
