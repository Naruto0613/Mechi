import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Medal, Star, Edit2, Check, X, Flame, LogOut } from 'lucide-react';
import { HSKLevel } from '../types';
import { saveUserProfile } from '../lib/db';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import GiftCardRedeemBox from '../components/GiftCardRedeemBox';

export default function ProfilePage() {
  const { profile, refreshProfile, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(profile?.displayName || '');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!profile) return null;

  const handleUpdateName = async () => {
    if (!newName.trim() || newName === profile.displayName) {
      setIsEditing(false);
      return;
    }

    setLoading(true);
    try {
      await saveUserProfile(profile.uid, { ...profile, displayName: newName.trim() });
      await refreshProfile();
      toast.success('Нэр шинэчлэгдлээ');
      setIsEditing(false);
    } catch (error) {
      console.error('Update name error:', error);
      toast.error('Шинэчлэхэд алдаа гарлаа');
    } finally {
      setLoading(false);
    }
  };

  const handleLevelChange = async (level: HSKLevel) => {
    setLoading(true);
    try {
      await saveUserProfile(profile.uid, { ...profile, selectedLevel: level });
      await refreshProfile();
      toast.success(`Түвшин HSK ${level} болж өөрчлөгдлөө`);
    } catch (error) {
      console.error('Update level error:', error);
    } finally {
      setLoading(false);
    }
  };

  const levels = [1, 2, 3, 4, 5, 6];

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-12 pb-6 sm:pb-20 animate-in fade-in duration-300" id="profile-page">
      <section className="bg-white p-5 sm:p-8 md:p-12 rounded-3xl sm:rounded-[3.5rem] border border-border-sub shadow-xl flex flex-col md:flex-row items-center gap-5 sm:gap-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-orange/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="w-24 h-24 sm:w-40 sm:h-40 md:w-48 md:h-48 bg-[#F3EDE3] rounded-full flex items-center justify-center text-ink relative z-10 border-4 sm:border-8 border-white shadow-xl shrink-0">
          <div className="text-4xl sm:text-6xl">👤</div>
        </div>
        
        <div className="relative z-10 space-y-3 sm:space-y-4 text-center md:text-left flex-1 w-full min-w-0">
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4">
            {isEditing ? (
              <div className="flex items-center justify-center gap-2 w-full max-w-sm">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="min-w-0 flex-1 text-xl sm:text-2xl md:text-4xl font-black text-ink bg-bg-soft border-b-4 border-primary-orange outline-none px-3 py-1.5 rounded-t-xl"
                  autoFocus
                />
                <button 
                  onClick={handleUpdateName}
                  disabled={loading}
                  className="w-11 h-11 flex items-center justify-center bg-emerald-500 text-white rounded-xl shrink-0 cursor-pointer"
                  aria-label="Хадгалах"
                >
                  <Check className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="w-11 h-11 flex items-center justify-center bg-rose-500 text-white rounded-xl shrink-0 cursor-pointer"
                  aria-label="Цуцлах"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-center md:justify-start gap-2 min-w-0 max-w-full">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-ink truncate">{profile.displayName || 'Суралцагч'}</h1>
                <button
                  onClick={() => setIsEditing(true)}
                  className="w-10 h-10 flex items-center justify-center rounded-xl text-ink/30 hover:text-primary-orange hover:bg-bg-soft transition-colors shrink-0 cursor-pointer"
                  aria-label="Нэр засах"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
          
          <p className="text-sm sm:text-base text-ink/40 font-semibold truncate">{profile.email}</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3 pt-1 sm:pt-2">
            <Badge icon={<Flame className="w-4 h-4 text-[#F20815] fill-[#F20815]" />} label={`${profile.currentStreak || 0} хоног`} />
            <Badge icon={<Star className="w-4 h-4 text-ink fill-ink" />} label={`${profile.totalXp || 0} XP`} />
            <Badge icon={<Medal className="w-4 h-4 text-[#F20815]" />} label={`HSK ${profile.selectedLevel || 1}`} />
          </div>
        </div>

        {/* Dynamic & visible logout button */}
        <button 
          onClick={async () => {
            await logout();
            navigate('/', { replace: true });
            toast.success('Амжилттай гарлаа');
          }}
          className="w-full md:w-auto min-h-[44px] md:absolute md:top-8 md:right-8 flex items-center justify-center gap-2 px-6 py-3 bg-rose-50 border border-rose-100 text-rose-600 rounded-2xl font-black text-xs hover:bg-rose-100 transition-all shadow-sm shrink-0 cursor-pointer relative z-10"
        >
          <LogOut className="w-4 h-4" /> Гарах
        </button>
      </section>

      <div className="grid lg:grid-cols-2 gap-5 sm:gap-8">
        <div className="bg-white p-5 sm:p-8 rounded-3xl sm:rounded-[3.5rem] border border-border-sub shadow-sm space-y-5 sm:space-y-8">
          <h3 className="text-xl sm:text-2xl font-black text-ink">Түвшин солих</h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3">
            {levels.map(l => (
              <button
                key={l}
                onClick={() => handleLevelChange(l as HSKLevel)}
                disabled={loading || profile.selectedLevel === l}
                className={`min-h-[60px] aspect-square rounded-2xl flex flex-col items-center justify-center gap-0.5 sm:gap-1 border-2 transition-all cursor-pointer ${
                  profile.selectedLevel === l 
                  ? 'bg-primary-orange border-primary-orange text-white shadow-lg' 
                  : 'bg-white border-border-sub text-ink/40 hover:border-primary-orange'
                }`}
              >
                <span className="text-[10px] font-black uppercase">HSK</span>
                <span className="text-lg sm:text-xl font-black tabular-nums">{l}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Subscription Info Card */}
        <div className="bg-white p-5 sm:p-8 rounded-3xl sm:rounded-[3.5rem] border border-border-sub shadow-sm space-y-5 sm:space-y-6 flex flex-col justify-between">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-ink mb-4">Сургалтын эрх & Төлбөр</h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex justify-between items-center gap-2 py-2.5 border-b border-border-sub">
                <span className="text-sm font-bold text-ink/60">Эрхийн төлөв:</span>
                {profile.isPaid ? (
                  <span className="text-[11px] sm:text-xs font-black bg-emerald-50 text-emerald-600 border border-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider shrink-0">
                    Premium Идэвхтэй
                  </span>
                ) : (
                  <span className="text-[11px] sm:text-xs font-black bg-red-50 text-red-600 border border-red-100 px-3 py-1 rounded-full uppercase tracking-wider animate-pulse shrink-0">
                    Идэвхгүй (15,000₮)
                  </span>
                )}
              </div>
              {profile.isPaid && profile.paidUntil && (
                <div className="flex justify-between items-center gap-2 py-2.5 border-b border-border-sub">
                  <span className="text-sm font-bold text-ink/60">Дуусах хугацаа:</span>
                  <span className="text-sm font-black text-ink tabular-nums">
                    {new Date(profile.paidUntil).toLocaleDateString('mn-MN')}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-center gap-2 py-2.5 border-b border-border-sub">
                <span className="text-sm font-bold text-ink/60">Сар бүрийн хураамж:</span>
                <span className="text-sm font-black text-primary-orange tabular-nums">15,000 ₮</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4 mt-2 sm:mt-4">
            {!profile.isPaid && (
              <button
                onClick={() => navigate('/payment')}
                className="w-full min-h-[48px] py-3.5 text-xs font-black bg-primary-orange hover:opacity-90 text-white rounded-2xl uppercase tracking-wider transition-all text-center flex items-center justify-center shadow-md cursor-pointer"
              >
                Сургалтын эрх нээх (15,000₮)
              </button>
            )}
            <GiftCardRedeemBox compact />
          </div>
        </div>
      </div>

      <div className="bg-ink p-6 sm:p-8 rounded-3xl sm:rounded-[3.5rem] text-white flex flex-col justify-center">
        <h3 className="text-2xl sm:text-3xl font-black mb-2">Тууштай байгаарай!</h3>
        <p className="text-sm sm:text-base text-white/60 mb-6 sm:mb-8">Та одоогоор {profile.currentStreak || 0} өдрийн дараалсан streak-тэй байна. Өдөр бүр 10 минут зарцуулж аялалаа үргэлжлүүлээрэй.</p>
        <div className="flex gap-2">
          {[...Array(7)].map((_, i) => (
            <div key={i} className={`flex-1 h-2 rounded-full ${i < (profile.currentStreak || 0) % 7 ? 'bg-primary-orange' : 'bg-white/10'}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Badge({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 py-2 bg-white border border-border-sub rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm text-ink shadow-sm tabular-nums">
      {icon} {label}
    </div>
  );
}
