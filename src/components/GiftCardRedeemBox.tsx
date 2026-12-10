import React, { useState } from 'react';
import { Gift, Loader2, CheckCircle2, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { redeemGiftCard } from '../lib/giftCards';

interface GiftCardRedeemBoxProps {
  compact?: boolean;
  onRedeemed?: () => void;
}

export default function GiftCardRedeemBox({ compact = false, onRedeemed }: GiftCardRedeemBoxProps) {
  const { profile, refreshProfile } = useAuth();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile?.uid) {
      toast.error('Эхлээд системд нэвтэрнэ үү.');
      return;
    }
    if (!code.trim()) {
      setErrorMsg('Бэлгийн картын кодоо оруулна уу.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const res = await redeemGiftCard(profile.uid, profile.email || '', code);
      await refreshProfile();
      const expiryLabel = new Date(res.expiresAt).toLocaleDateString('mn-MN');
      const msg = `Баяр хүргэе! 1 сарын Premium эрх идэвхжлээ (Дуусах: ${expiryLabel})`;
      setSuccessMsg(msg);
      setCode('');
      toast.success('🎁 1 сарын Premium эрх амжилттай идэвхжлээ!');
      if (onRedeemed) {
        onRedeemed();
      }
    } catch (err: any) {
      const message =
        err?.message && !err.message.startsWith('{')
          ? err.message
          : 'Бэлгийн карт идэвхжүүлэхэд алдаа гарлаа. Кодоо шалгаад дахин оролдоно уу.';
      setErrorMsg(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={
        compact
          ? 'w-full bg-[#FAF6F0] border border-border-sub rounded-2xl p-4 space-y-3 text-left'
          : 'bg-white rounded-3xl sm:rounded-[2rem] border border-border-sub shadow-xl p-5 sm:p-8 space-y-4'
      }
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-red-50 border border-red-200 rounded-xl flex items-center justify-center text-primary-orange shrink-0">
          <Gift className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h4 className="font-black text-ink text-sm sm:text-base flex items-center gap-1.5">
            <span className="truncate">Бэлгийн карт идэвхжүүлэх</span>
            <Sparkles className="w-4 h-4 text-primary-orange shrink-0" />
          </h4>
          <p className="text-xs text-ink/60 font-medium">
            Код оруулаад шууд 1 сарын (30 хоног) Premium эрх аваарай
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={code}
          onChange={(e) => {
            setCode(e.target.value.toUpperCase());
            if (errorMsg) setErrorMsg(null);
          }}
          placeholder="MECHI-XXXX-XXXX"
          disabled={loading}
          autoComplete="off"
          spellCheck={false}
          className="flex-1 min-h-[48px] bg-white border border-border-sub focus:border-primary-orange rounded-xl px-4 py-3 font-mono font-bold text-base sm:text-sm text-ink uppercase tracking-wider outline-none transition-colors"
        />
        <button
          type="submit"
          disabled={loading || !code.trim()}
          className="min-h-[48px] px-5 py-3 bg-ink text-white rounded-xl font-black text-xs uppercase tracking-wider hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          <span>{loading ? 'Шалгаж байна...' : 'Идэвхжүүлэх'}</span>
        </button>
      </form>

      {errorMsg && (
        <p className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-100 px-3 py-2 rounded-xl">
          {errorMsg}
        </p>
      )}

      {successMsg && (
        <div className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2.5 rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}
    </div>
  );
}
