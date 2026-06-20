'use client';

import { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';

type Props = {
  open: boolean;
  onClose: () => void;
};

const subscriptions = ['Старт — 2 900₽/мес', 'Про — 4 900₽/мес', 'Элит — 7 900₽/мес'];

export default function SignupModal({ open, onClose }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sub, setSub] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !sub) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setName('');
      setPhone('');
      setSub('');
      setSubmitted(false);
    }, 300);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ maxWidth: 390, margin: '0 auto' }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Sheet */}
      <div
        className="relative w-full bg-[#111] rounded-t-3xl px-5 pt-5 pb-8 z-10"
        style={{ boxShadow: '0 -4px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,107,0,0.12)' }}
      >
        {/* Handle */}
        <div className="w-10 h-1 bg-[#2A2A2A] rounded-full mx-auto mb-5" />

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-white font-black text-xl">Записаться</h2>
            <p className="text-[#888] text-xs mt-0.5">Мы перезвоним в течение 10 минут</p>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-[#1E1E1E] flex items-center justify-center"
          >
            <X size={15} className="text-[#888]" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center py-6 gap-3">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl"
              style={{ background: 'rgba(255,107,0,0.15)', border: '1px solid rgba(255,107,0,0.4)' }}
            >
              ✅
            </div>
            <p className="text-white font-bold text-lg text-center">Заявка отправлена!</p>
            <p className="text-[#888] text-sm text-center leading-relaxed">
              Наш менеджер свяжется с вами в ближайшее время.
            </p>
            <button
              onClick={handleClose}
              className="mt-2 w-full bg-[#FF6B00] text-white font-bold py-3.5 rounded-xl orange-glow active:scale-95 transition-all"
            >
              Отлично!
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-[#888] text-xs font-semibold uppercase tracking-wide mb-1.5 block">Ваше имя</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Иван Иванов"
                className="w-full bg-[#181818] border border-[#2A2A2A] text-white text-sm rounded-xl px-4 py-3.5 outline-none focus:border-[#FF6B00]/60 placeholder-[#444] transition-colors"
                required
              />
            </div>
            <div>
              <label className="text-[#888] text-xs font-semibold uppercase tracking-wide mb-1.5 block">Телефон</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (999) 000-00-00"
                className="w-full bg-[#181818] border border-[#2A2A2A] text-white text-sm rounded-xl px-4 py-3.5 outline-none focus:border-[#FF6B00]/60 placeholder-[#444] transition-colors"
                required
              />
            </div>
            <div>
              <label className="text-[#888] text-xs font-semibold uppercase tracking-wide mb-1.5 block">Абонемент</label>
              <div className="relative">
                <select
                  value={sub}
                  onChange={(e) => setSub(e.target.value)}
                  className="w-full appearance-none bg-[#181818] border border-[#2A2A2A] text-sm rounded-xl px-4 py-3.5 outline-none focus:border-[#FF6B00]/60 transition-colors pr-10"
                  style={{ color: sub ? 'white' : '#444' }}
                  required
                >
                  <option value="" disabled>Выберите тариф</option>
                  {subscriptions.map((s) => (
                    <option key={s} value={s} style={{ color: 'white', background: '#181818' }}>{s}</option>
                  ))}
                </select>
                <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#555] pointer-events-none" />
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-[#FF6B00] text-white font-bold py-4 rounded-xl orange-glow active:scale-95 transition-all mt-1 text-base disabled:opacity-40"
              disabled={!name.trim() || !phone.trim() || !sub}
            >
              Отправить заявку
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
