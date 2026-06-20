'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Dumbbell } from 'lucide-react';
import SignupModal from './SignupModal';

function useCountUp(target: number, duration = 1400, delay = 0) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      started.current = true;
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay);
    return () => clearTimeout(timer);
  }, [target, duration, delay]);

  return count;
}

const statsData = [
  { prefix: '★', value: 4.9, suffix: '', label: 'рейтинг', delay: 0, isFloat: true },
  { prefix: '#', value: 1, suffix: '', label: 'в городе', delay: 100 },
  { prefix: '', value: 500, suffix: '+', label: 'довольных клиентов', delay: 200 },
  { prefix: '', value: 24, suffix: '/7', label: 'доступ', delay: 300 },
  { prefix: '', value: 5, suffix: '', label: 'лет опыта', delay: 400 },
  { prefix: '', value: 2900, suffix: '₽', label: 'от / мес', delay: 500 },
];

const programs = [
  { icon: '🏋️', name: 'Силовые', desc: 'Рост мышц и силы' },
  { icon: '🏃', name: 'Кардио', desc: 'Выносливость и сжигание жира' },
  { icon: '🧘', name: 'Йога', desc: 'Гибкость и баланс' },
  { icon: '🥊', name: 'Бокс', desc: 'Скорость и реакция' },
  { icon: '⚡', name: 'Crossfit', desc: 'Функциональная сила' },
  { icon: '🤸', name: 'Stretching', desc: 'Растяжка и восстановление' },
];

function StatCard({ prefix = '', value, suffix, label, delay, isFloat }: {
  prefix?: string; value: number; suffix: string; label: string; delay: number; isFloat?: boolean;
}) {
  const count = useCountUp(isFloat ? Math.round(value * 10) : value, 1200, delay);
  const display = isFloat ? (count / 10).toFixed(1) : count.toLocaleString('ru-RU');
  const isLarge = value >= 1000;

  return (
    <div
      className="relative flex flex-col items-center justify-center rounded-2xl bg-[#111] p-4 text-center overflow-hidden"
      style={{ boxShadow: '0 0 0 1px rgba(255,107,0,0.25), inset 0 1px 0 rgba(255,107,0,0.1)' }}
    >
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(255,107,0,0.12) 0%, transparent 70%)' }}
      />
      <span
        className="relative font-black text-white leading-none"
        style={{ fontSize: isLarge ? '1.35rem' : '1.75rem' }}
      >
        {prefix && <span className="text-[#FF6B00]">{prefix}</span>}
        {display}
        {suffix && <span className="text-[#FF6B00]">{suffix}</span>}
      </span>
      <span className="relative text-[#888] text-xs mt-1.5 leading-tight">{label}</span>
    </div>
  );
}

export default function HomeTab() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="tab-content scrollbar-hide animate-tab-in">
      {/* Animated Hero */}
      <div className="relative overflow-hidden" style={{ height: '62vw', minHeight: 240, maxHeight: 320 }}>
        <div className="absolute inset-0 bg-[#080808]" />

        {/* Animated gradient background */}
        <div
          className="absolute inset-0 animate-hero-gradient"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 80%, rgba(255,107,0,0.18) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 20% 30%, rgba(255,107,0,0.06) 0%, transparent 60%)',
          }}
        />

        {/* Floating particles */}
        {[
          { size: 4, top: '15%', left: '10%', cls: 'animate-float-1' },
          { size: 3, top: '35%', left: '75%', cls: 'animate-float-2' },
          { size: 5, top: '60%', left: '20%', cls: 'animate-float-3' },
          { size: 3, top: '20%', left: '55%', cls: 'animate-float-4' },
          { size: 4, top: '70%', left: '80%', cls: 'animate-float-5' },
          { size: 2, top: '45%', left: '45%', cls: 'animate-float-6' },
          { size: 3, top: '80%', left: '35%', cls: 'animate-float-1' },
          { size: 5, top: '10%', left: '85%', cls: 'animate-float-3' },
        ].map((p, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-[#FF6B00] ${p.cls}`}
            style={{ width: p.size, height: p.size, top: p.top, left: p.left, opacity: 0.35 }}
          />
        ))}

        {/* Glowing rings */}
        <div className="absolute" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
          {/* Pulsing rings */}
          <div
            className="absolute rounded-full border border-[#FF6B00]/30 animate-pulse-ring"
            style={{ width: 140, height: 140, top: '50%', left: '50%', marginTop: -70, marginLeft: -70 }}
          />
          <div
            className="absolute rounded-full border border-[#FF6B00]/20 animate-pulse-ring-delay"
            style={{ width: 140, height: 140, top: '50%', left: '50%', marginTop: -70, marginLeft: -70 }}
          />
          {/* Slow spinning ring */}
          <div
            className="absolute rounded-full animate-spin-slow"
            style={{
              width: 120,
              height: 120,
              top: '50%',
              left: '50%',
              marginTop: -60,
              marginLeft: -60,
              border: '1px dashed rgba(255,107,0,0.25)',
            }}
          />
          <div
            className="absolute rounded-full animate-spin-slow-reverse"
            style={{
              width: 90,
              height: 90,
              top: '50%',
              left: '50%',
              marginTop: -45,
              marginLeft: -45,
              border: '1px solid rgba(255,107,0,0.15)',
            }}
          />
          {/* Center glow */}
          <div
            className="absolute rounded-full"
            style={{
              width: 64,
              height: 64,
              top: '50%',
              left: '50%',
              marginTop: -32,
              marginLeft: -32,
              background: 'radial-gradient(circle, rgba(255,107,0,0.35) 0%, transparent 70%)',
            }}
          />
          {/* Dumbbell icon in center */}
          <div
            className="absolute flex items-center justify-center"
            style={{
              width: 44,
              height: 44,
              top: '50%',
              left: '50%',
              marginTop: -22,
              marginLeft: -22,
              background: 'rgba(255,107,0,0.15)',
              borderRadius: 14,
              border: '1px solid rgba(255,107,0,0.4)',
            }}
          >
            <Dumbbell size={20} className="text-[#FF6B00]" />
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-24"
          style={{ background: 'linear-gradient(to bottom, transparent, #0A0A0A)' }}
        />

        {/* Hero text bottom */}
        <div className="absolute bottom-4 left-5 right-5">
          <span className="text-[#FF6B00] text-[10px] font-bold uppercase tracking-widest">Premium Fitness</span>
          <h1 className="text-white font-black text-[40px] leading-none tracking-tight mt-0.5">
            IRON <span className="text-[#FF6B00]">CLUB</span>
          </h1>
          <p className="text-[#999] text-xs mt-1">Тренируйся как профессионал. Результат гарантирован.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="px-4 mt-4">
        <h2 className="text-white font-bold text-sm mb-3 uppercase tracking-widest text-[#888]">Наши результаты</h2>
        <div className="grid grid-cols-3 gap-2.5">
          {statsData.map((s, i) => (
            <StatCard key={i} prefix={s.prefix} value={s.value} suffix={s.suffix} label={s.label} delay={s.delay} isFloat={(s as any).isFloat} />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="px-4 mt-5">
        <button
          onClick={() => setModalOpen(true)}
          className="w-full bg-[#FF6B00] text-white font-bold text-base py-4 rounded-2xl orange-glow active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          Записаться
          <ChevronRight size={18} strokeWidth={2.5} />
        </button>
      </div>

      {/* Programs horizontal scroll */}
      <div className="mt-6 pb-2">
        <h3 className="text-white font-bold text-sm px-4 mb-3 uppercase tracking-widest text-[#888]">Наши программы</h3>
        <div className="flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-1">
          {programs.map((prog, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[110px] rounded-2xl bg-[#111] p-3.5 flex flex-col gap-2"
              style={{ boxShadow: '0 0 0 1px rgba(255,107,0,0.15), inset 0 1px 0 rgba(255,107,0,0.07)' }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                style={{ background: 'rgba(255,107,0,0.12)' }}
              >
                {prog.icon}
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-tight">{prog.name}</p>
                <p className="text-[#777] text-[10px] mt-0.5 leading-tight">{prog.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pb-6" />

      <SignupModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
