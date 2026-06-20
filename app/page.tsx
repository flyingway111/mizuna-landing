'use client';

import { useState, useEffect, useRef } from 'react';
import { MapPin, Clock, Users, Award, Calendar, Phone, Mail, Instagram, ChevronRight, Star } from 'lucide-react';

// Sakura (Cherry Blossom) SVG Icon
function SakuraIcon({ size = 24, className = '', onMouseEnter, onMouseLeave }: {
  size?: number;
  className?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <path
        d="M20 20 Q20 8 20 2 Q22 8 26 12 Q22 16 20 20"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M20 20 Q28 14 34 10 Q30 16 28 22 Q24 20 20 20"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M20 20 Q26 26 30 34 Q24 30 20 28 Q20 24 20 20"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M20 20 Q14 26 10 34 Q12 26 16 22 Q18 22 20 20"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M20 20 Q12 16 6 10 Q10 16 14 20 Q18 20 20 20"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="20" cy="20" r="2" fill="currentColor" />
    </svg>
  );
}

// Floating Sakura Petal
function SakuraPetal({ className, size = 36 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <ellipse cx="30" cy="18" rx="10" ry="16" fill="#E8A598" opacity="0.85" transform="rotate(0 30 30)" />
      <ellipse cx="30" cy="18" rx="10" ry="16" fill="#E8A598" opacity="0.85" transform="rotate(72 30 30)" />
      <ellipse cx="30" cy="18" rx="10" ry="16" fill="#F0BFB8" opacity="0.85" transform="rotate(144 30 30)" />
      <ellipse cx="30" cy="18" rx="10" ry="16" fill="#E8A598" opacity="0.85" transform="rotate(216 30 30)" />
      <ellipse cx="30" cy="18" rx="10" ry="16" fill="#F0BFB8" opacity="0.85" transform="rotate(288 30 30)" />
      <circle cx="30" cy="30" r="4" fill="#F5D5CC" />
    </svg>
  );
}

// Brush Stroke SVG
function BrushStroke() {
  return (
    <svg
      width="60"
      height="16"
      viewBox="0 0 60 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.4 }}
    >
      <path
        d="M2 8 Q15 4 30 8 Q45 12 58 8"
        stroke="#C4956A"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

// Section Divider with Diamond
function SectionDivider() {
  return (
    <div className="section-divider py-12">
      <span className="diamond">◇</span>
    </div>
  );
}

// Page Number
function PageNumber({ num }: { num: string }) {
  return (
    <div className="absolute right-8 top-1/2 -translate-y-1/2 text-xs text-[#C4956A]/40 tracking-widest font-light hidden lg:block">
      {num}
    </div>
  );
}

// Hook for intersection observer
function useInView(options = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.15, ...options }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isInView };
}

// Animated counter
function AnimatedCounter({ end, suffix = '', duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const { ref, isInView } = useInView();
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true;
      const startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(end * easeOut));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// Fade section wrapper
function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// Word by word animation component
function AnimatedQuote({ text, className = '' }: { text: string; className?: string }) {
  const { ref, isInView } = useInView();
  const words = text.split(' ');

  return (
    <span ref={ref} className={className}>
      {words.map((word, index) => (
        <span
          key={index}
          style={{
            display: 'inline-block',
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateY(0)' : 'translateY(10px)',
            transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 80}ms, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 80}ms`,
            marginRight: '0.3em',
          }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

// Katana Slash Letter Animation \u2014 cut + shockwave aftereffect
type LetterPhase = 'hidden' | 'joined' | 'drifted' | 'settled';

function KatanaSlashTitle({ text }: { text: string }) {
  const [phases, setPhases] = useState<LetterPhase[]>(Array(text.length).fill('hidden'));
  const [slashPos, setSlashPos] = useState(-15);
  const [showSlash, setShowSlash] = useState(false);
  const letters = text.split('');
  const totalDuration = 200 + letters.length * 90;

  const setPhase = (i: number, phase: LetterPhase) => {
    setPhases(prev => { const n = [...prev]; n[i] = phase; return n; });
  };

  useEffect(() => {
    const start = setTimeout(() => {
      setShowSlash(true);
      const t0 = Date.now();
      const revealed = new Set<number>();

      const tick = () => {
        const elapsed = Date.now() - t0;
        const progress = Math.min(elapsed / totalDuration, 1);
        setSlashPos(-15 + progress * 130);

        const revealIdx = Math.floor(progress * letters.length);
        for (let i = 0; i <= revealIdx && i < letters.length; i++) {
          if (!revealed.has(i)) {
            revealed.add(i);
            // Phase 1: halves join
            setPhase(i, 'joined');
            // Phase 2: drift apart (impact shockwave)
            setTimeout(() => setPhase(i, 'drifted'), 80);
            // Phase 3: settle back
            setTimeout(() => setPhase(i, 'settled'), 280);
          }
        }

        if (progress < 1) requestAnimationFrame(tick);
        else setTimeout(() => setShowSlash(false), 300);
      };
      requestAnimationFrame(tick);
    }, 250);
    return () => clearTimeout(start);
  }, []);

  const base: React.CSSProperties = {
    fontSize: 'inherit', fontWeight: 'inherit', fontFamily: 'inherit',
    letterSpacing: 'inherit', lineHeight: 'inherit',
    display: 'block', whiteSpace: 'nowrap',
  };

  const getTopStyle = (phase: LetterPhase): React.CSSProperties => ({
    ...base,
    clipPath: 'polygon(-10% 0%, 110% 0%, 115% 57%, -15% 57%)',
    opacity: phase === 'hidden' ? 0 : phase === 'drifted' ? 0.65 : 1,
    filter: phase === 'drifted' ? 'blur(2px)' : 'blur(0)',
    transform: phase === 'hidden' ? 'translateY(-16px)' : phase === 'drifted' ? 'translateY(-10px) skewY(-1deg)' : 'translateY(0)',
    transition: phase === 'drifted'
      ? 'transform 0.15s ease-out, opacity 0.1s ease, filter 0.15s ease'
      : 'transform 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.25s ease, filter 0.3s ease',
    textShadow: phase === 'settled' ? '0 0 20px rgba(196,149,106,0.3)' : 'none',
  });

  const getBottomStyle = (phase: LetterPhase): React.CSSProperties => ({
    ...base,
    clipPath: 'polygon(-15% 57%, 115% 57%, 110% 100%, -10% 100%)',
    position: 'absolute', top: 0, left: 0,
    opacity: phase === 'hidden' ? 0 : phase === 'drifted' ? 0.65 : 1,
    filter: phase === 'drifted' ? 'blur(2px)' : 'blur(0)',
    transform: phase === 'hidden' ? 'translateY(16px)' : phase === 'drifted' ? 'translateY(10px) skewY(1deg)' : 'translateY(0)',
    transition: phase === 'drifted'
      ? 'transform 0.15s ease-out, opacity 0.1s ease, filter 0.15s ease'
      : 'transform 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.25s ease, filter 0.3s ease',
    textShadow: phase === 'settled' ? '0 0 20px rgba(196,149,106,0.3)' : 'none',
  });

  return (
    <div className="relative inline-flex items-center select-none" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
      {/* Katana slash line */}
      {showSlash && (
        <div aria-hidden style={{
          position: 'absolute', left: `${slashPos}%`, top: '50%',
          transform: 'rotate(-12deg) translateY(-50%)',
          width: '18%', height: '3px',
          background: 'linear-gradient(90deg, transparent 0%, #C4956A 25%, #fff 50%, #C4956A 75%, transparent 100%)',
          boxShadow: '0 0 24px rgba(196,149,106,1), 0 0 60px rgba(196,149,106,0.5)',
          zIndex: 20, pointerEvents: 'none',
        }} />
      )}

      {letters.map((letter, i) => {
        const phase = phases[i];
        return (
          <div key={i} style={{ position: 'relative', display: 'inline-block' }}>
            <span style={getTopStyle(phase)}>{letter}</span>
            <span aria-hidden style={getBottomStyle(phase)}>{letter}</span>
          </div>
        );
      })}
    </div>
  );
}

const kanjiDecorators = ['料理', '鴨', '抹茶', '刺身'];

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [sakuraHover, setSakuraHover] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const restaurants = [
    {
      name: 'Патриаршие',
      address: 'ул. Малая Бронная, 15',
      hours: '12:00 — 00:00',
      seats: 80,
      check: '3 500 ₽',
      desc: 'Уютный зал с видом на пруды. Идеально для романтических вечеров и деловых встреч в камерной атмосфере.',
      kanji: '美',
    },
    {
      name: 'Москва-Сити',
      address: 'Пресненская наб., 12, башня Федерация',
      hours: '12:00 — 01:00',
      seats: 120,
      check: '4 200 ₽',
      desc: 'Панорамный вид на Москву с 62 этажа. Пространство для тех, кто ценит высоту во всех смыслах.',
      kanji: '都',
    },
    {
      name: 'Барвиха',
      address: 'Рублёво-Успенское ш., Барвиха Luxury Village',
      hours: '13:00 — 23:00',
      seats: 60,
      check: '5 000 ₽',
      desc: 'Терраса с японским садом. Закрытые банкетные залы и приватные кабинеты для особых случаев.',
      kanji: '林',
    },
  ];

  const dishes = [
    {
      name: 'Тартар из тунца с юдзу',
      price: '2 800 ₽',
      desc: 'Дикий голубой тунец, икра тобико, цитрус юдзу, хрустящий нори, соус понзу. Подаётся на льду.',
      kanji: '刺身',
      badge: 'Рекомендуем',
      tags: ['морепродукты', 'без глютена'],
    },
    {
      name: 'Том Ям с морепродуктами',
      price: '1 900 ₽',
      desc: 'Тигровые креветки, мидии, кальмар, кокосовое молоко, галангал, лемонграсс, листья кафрского лайма.',
      kanji: '汁',
      tags: ['морепродукты', 'острое'],
    },
    {
      name: 'Утка по-пекински 24 часа',
      price: '4 200 ₽',
      desc: 'Утка маринуется 24 часа, запекается до хрустящей корочки. Подаётся с хойсином, огурцом и блинчиками маньтоу.',
      kanji: '鴨',
      badge: 'Хит',
      tags: ['глютен'],
    },
    {
      name: 'Матча крем-брюле',
      price: '980 ₽',
      desc: 'Матча церемониального класса из Удзи, ваниль Мадагаскар, карамельная корочка, мороженое юдзу.',
      kanji: '抹茶',
      tags: ['без глютена', 'вегетарианское'],
    },
  ];

  const reviews = [
    {
      name: 'Анна Соколова',
      date: 'Март 2026',
      text: 'Были на дне рождения в Патриарших — всё безупречно. Тартар из тунца — лучшее что я ела в Москве. Персонал внимательный, не навязчивый. Однозначно вернёмся.',
    },
    {
      name: 'Михаил Орлов',
      date: 'Февраль 2026',
      text: 'Ужин в Сити с видом на ночную Москву — незабываемо. Утка по-пекински готовится прямо при тебе. Вино подобрали идеально к блюдам. Рекомендую всем коллегам.',
    },
    {
      name: 'Екатерина Лебедева',
      date: 'Январь 2026',
      text: 'Барвиха — отдельное произведение искусства. Японский сад, тишина, сервис на уровне пятизвёздочного отеля. Матча крем-брюле — теперь моё любимое десертное блюдо в мире.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F4EF] text-[#1A1714]">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#F8F4EF]/90 backdrop-blur-md border-b border-[#EDE8E0]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span
              className="text-2xl font-light tracking-[0.15em] font-cormorant"
              style={{ fontFamily: 'var(--font-cormorant), serif' }}
            >
              MIZUNA
            </span>
            <SakuraIcon
              size={24}
              className={`text-[#C4956A] cursor-pointer transition-all hover:text-[#D4A57A] ${
                sakuraHover ? 'sakura-fast' : 'sakura-slow'
              }`}
              onMouseEnter={() => setSakuraHover(true)}
              onMouseLeave={() => setSakuraHover(false)}
            />
          </div>
          <div className="hidden md:flex items-center gap-12">
            <a href="#restaurants" className="text-sm text-[#1A1714]/60 hover:text-[#C4956A] transition-colors cursor-pointer tracking-wide">
              Рестораны
            </a>
            <a href="#menu" className="text-sm text-[#1A1714]/60 hover:text-[#C4956A] transition-colors cursor-pointer tracking-wide">
              Меню
            </a>
            <a href="#chef" className="text-sm text-[#1A1714]/60 hover:text-[#C4956A] transition-colors cursor-pointer tracking-wide">
              Шеф-повар
            </a>
          </div>
          <a
            href="https://t.me/xapsu"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm tracking-wide"
          >
            Забронировать
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center relative px-6 overflow-hidden">
        {/* Floating Sakura Petals */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <SakuraPetal size={44} className="petal-1 absolute left-[8%] top-0" />
          <SakuraPetal size={32} className="petal-2 absolute left-[22%] top-0" />
          <SakuraPetal size={52} className="petal-3 absolute right-[15%] top-0" />
          <SakuraPetal size={36} className="petal-4 absolute right-[32%] top-0" />
          <SakuraPetal size={28} className="petal-5 absolute left-[45%] top-0" />
          <SakuraPetal size={40} className="petal-6 absolute right-[5%] top-0" />
          <SakuraPetal size={24} className="petal-7 absolute left-[60%] top-0" />
        </div>

        {/* Ghost kanji background */}
        <div
          className="absolute text-[280px] md:text-[400px] font-light select-none pointer-events-none kanji-ghost"
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            color: '#C4956A',
          }}
        >
          美食
        </div>

        <div className="text-center max-w-5xl relative z-10">
          <p className="text-[#C4956A] text-xs tracking-[0.4em] mb-8 uppercase">
            Паназиатская кухня · Москва
          </p>

          <div className="flex items-center justify-center gap-4 mb-6">
            <h1
              className="text-[100px] md:text-[140px] lg:text-[180px] font-light leading-none tracking-wider"
              style={{ fontFamily: 'var(--font-cormorant), serif' }}
            >
              <KatanaSlashTitle text="MIZUNA" />
            </h1>
            <SakuraIcon
              size={40}
              className={`text-[#C4956A] cursor-pointer transition-all hover:text-[#D4A57A] ${
                sakuraHover ? 'sakura-fast' : 'sakura-slow'
              }`}
              onMouseEnter={() => setSakuraHover(true)}
              onMouseLeave={() => setSakuraHover(false)}
            />
          </div>

          <p className="text-lg md:text-xl text-[#1A1714]/60 font-light mb-12 tracking-wide"
             style={{ fontFamily: 'var(--font-cormorant), serif' }}>
            Японская точность. Тайская смелость. Китайская глубина.
          </p>

          <a
            href="https://t.me/xapsu"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2"
          >
            Забронировать столик
            <ChevronRight size={16} />
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="text-xs tracking-[0.2em] text-[#1A1714]/30">SCROLL</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#C4956A]/40 to-transparent" />
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 md:py-40 px-6 relative" id="philosophy">
        <PageNumber num="01" />
        <div className="max-w-7xl mx-auto">
          <SectionDivider />
          <FadeSection>
            <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
              <div>
                <blockquote
                  className="text-3xl md:text-4xl lg:text-5xl font-light italic leading-tight text-[#1A1714]/90"
                  style={{ fontFamily: 'var(--font-cormorant), serif' }}
                >
                  <AnimatedQuote text="&ldquo;Каждое блюдо — это диалог между традициями и современностью.&rdquo;" />
                </blockquote>
              </div>
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="accent-line" />
                  <BrushStroke />
                </div>
                <p className="text-base md:text-lg text-[#1A1714]/60 leading-relaxed">
                  Мы не просто готовим еду — мы создаём опыт. Наши шеф-повара изучили техники трёх кулинарных столиц Азии, чтобы объединить их в гармоничном симбиозе. Японская точность в нарезке, тайская смелость в специях, китайская глубина в техниках — каждый элемент продуман до мелочей.
                </p>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* Restaurants Section */}
      <section className="py-32 md:py-40 px-6 border-t border-[#EDE8E0] relative" id="restaurants">
        <PageNumber num="02" />
        <div className="max-w-7xl mx-auto">
          <FadeSection>
            <div className="mb-16">
              <div className="flex items-center gap-4 mb-6">
                <div className="accent-line" />
                <BrushStroke />
              </div>
              <h2
                className="text-4xl md:text-5xl lg:text-6xl font-light mb-4"
                style={{ fontFamily: 'var(--font-cormorant), serif' }}
              >
                Рестораны
              </h2>
              <p className="text-[#1A1714]/50 max-w-lg">
                Три уникальных локации, каждая со своим характером и атмосферой
              </p>
            </div>
          </FadeSection>

          <div className="grid md:grid-cols-3 gap-8">
            {restaurants.map((restaurant, index) => (
              <FadeSection key={restaurant.name} delay={index * 150}>
                <div className="bg-[#EDE8E0] p-8 restaurant-card border-slide relative overflow-hidden flex flex-col gap-6">
                  <span
                    className="absolute bottom-4 right-6 text-7xl font-light select-none pointer-events-none"
                    style={{ fontFamily: 'var(--font-cormorant), serif', color: '#C4956A', opacity: 0.06 }}
                  >
                    {restaurant.kanji}
                  </span>
                  <div>
                    <h3 className="text-2xl font-light mb-3" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                      {restaurant.name}
                    </h3>
                    <p className="text-sm text-[#1A1714]/50 leading-relaxed">{restaurant.desc}</p>
                  </div>
                  <div className="space-y-3 text-sm text-[#1A1714]/60 relative z-10">
                    <div className="flex items-start gap-3">
                      <MapPin size={15} className="text-[#C4956A] mt-0.5 flex-shrink-0" />
                      <span>{restaurant.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock size={15} className="text-[#C4956A] flex-shrink-0" />
                      <span>{restaurant.hours}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users size={15} className="text-[#C4956A] flex-shrink-0" />
                      <span>{restaurant.seats} мест · средний чек {restaurant.check}</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-[#C4956A]/20">
                    <a href="https://t.me/xapsu" target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#C4956A] text-sm hover:gap-3 transition-all cursor-pointer">
                      Забронировать <ChevronRight size={14} />
                    </a>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-32 md:py-40 px-6 bg-[#EDE8E0]/50 relative" id="menu">
        <PageNumber num="03" />
        <div className="max-w-7xl mx-auto">
          <FadeSection>
            <div className="mb-16">
              <div className="flex items-center gap-4 mb-6">
                <div className="accent-line" />
                <BrushStroke />
              </div>
              <h2
                className="text-4xl md:text-5xl lg:text-6xl font-light mb-4"
                style={{ fontFamily: 'var(--font-cormorant), serif' }}
              >
                Меню
              </h2>
              <p className="text-[#1A1714]/50 max-w-lg">
                Фирменные блюда от наших шеф-поваров
              </p>
            </div>
          </FadeSection>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {dishes.map((dish, index) => (
              <FadeSection key={dish.name} delay={index * 150}>
                <div className="bg-[#F8F4EF] p-8 dish-card border border-[#EDE8E0] relative overflow-hidden">
                  <span
                    className="absolute bottom-2 right-4 text-6xl font-light select-none pointer-events-none"
                    style={{ fontFamily: 'var(--font-cormorant), serif', color: '#C4956A', opacity: 0.06 }}
                  >
                    {dish.kanji}
                  </span>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-medium" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                          {dish.name}
                        </h3>
                        {dish.badge && (
                          <span className="text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-full bg-[#C4956A]/15 text-[#C4956A] font-medium">
                            {dish.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-[#C4956A] font-medium whitespace-nowrap ml-4 text-lg" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                        {dish.price}
                      </span>
                    </div>
                    <p className="text-sm text-[#1A1714]/50 leading-relaxed mb-4">{dish.desc}</p>
                    <div className="flex gap-2 flex-wrap">
                      {dish.tags.map(tag => (
                        <span key={tag} className="text-[10px] tracking-wide uppercase px-2 py-1 rounded-full border border-[#EDE8E0] text-[#1A1714]/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>

          <FadeSection delay={600}>
            <div className="mt-16 text-center">
              <a
                href="https://t.me/xapsu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C4956A] hover:text-[#D4A57A] transition-colors cursor-pointer text-sm tracking-wider"
              >
                Посмотреть полное меню
                <ChevronRight size={16} />
              </a>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-32 md:py-40 px-6 relative" id="chef">
        <PageNumber num="04" />
        <div className="max-w-7xl mx-auto">
          <FadeSection>
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="aspect-square flex items-center justify-center relative bg-[#EDE8E0] rounded-3xl">
                <span
                  className="text-[120px] md:text-[180px] font-light select-none"
                  style={{
                    fontFamily: 'var(--font-cormorant), serif',
                    color: '#C4956A',
                    opacity: 0.08,
                  }}
                >
                  料理人
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#F8F4EF] via-transparent to-transparent rounded-3xl" />
              </div>
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="accent-line" />
                  <BrushStroke />
                </div>
                <p className="text-[#C4956A] text-xs tracking-[0.3em] mb-4 uppercase">Шеф-повар</p>
                <h2
                  className="text-4xl md:text-5xl lg:text-6xl font-light mb-4"
                  style={{ fontFamily: 'var(--font-cormorant), serif' }}
                >
                  Хидэки Мацумото
                </h2>
                <p className="text-lg text-[#1A1714]/70 mb-8" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                  Бренд-шеф MIZUNA
                </p>
                <p className="text-[#1A1714]/60 leading-relaxed mb-10">
                  Обучался в Токио под руководством мастера суши Кендзиро Окамото. После 12 лет работы в Японии и Таиланде открыл MIZUNA в Москве. Его философия — сохранять подлинность азиатских техник, адаптируя их к лучшим российским продуктам.
                </p>

                <blockquote className="border-l-2 border-[#C4956A] pl-5 mb-10 italic text-[#1A1714]/50 text-lg leading-relaxed" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                  «Я готовлю не рецепты — я воссоздаю воспоминания о том, как пахнет утро в Токио и вечер в Бангкоке.»
                </blockquote>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { place: 'Ryugin', city: 'Токио', years: '2005–2014' },
                    { place: 'Nahm', city: 'Бангкок', years: '2014–2017' },
                    { place: 'MIZUNA', city: 'Москва', years: '2017 — н.в.' },
                  ].map(item => (
                    <div key={item.place} className="bg-[#EDE8E0] rounded-2xl p-4 text-center">
                      <div className="text-base font-medium mb-1" style={{ fontFamily: 'var(--font-cormorant), serif' }}>{item.place}</div>
                      <div className="text-xs text-[#C4956A] mb-1">{item.city}</div>
                      <div className="text-xs text-[#1A1714]/40">{item.years}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-6 text-[#1A1714]/40 text-sm">
                  <div className="flex items-center gap-2">
                    <Award size={18} className="text-[#C4956A]" />
                    <span>Мишлен 2024</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star size={18} className="text-[#C4956A]" />
                    <span>2 звезды</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-32 md:py-40 px-6 bg-[#EDE8E0]/40 border-t border-[#EDE8E0]">
        <div className="max-w-7xl mx-auto">
          <FadeSection>
            <div className="mb-16">
              <div className="flex items-center gap-4 mb-6">
                <div className="accent-line" />
                <BrushStroke />
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-4" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                Отзывы гостей
              </h2>
              <p className="text-[#1A1714]/50">Что говорят те, кто уже побывал у нас</p>
            </div>
          </FadeSection>
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <FadeSection key={review.name} delay={index * 150}>
                <div className="bg-[#F8F4EF] p-8 rounded-3xl border border-[#EDE8E0] flex flex-col gap-5">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="text-[#C4956A]" fill="#C4956A" />
                    ))}
                  </div>
                  <p className="text-[#1A1714]/65 leading-relaxed text-sm flex-1">«{review.text}»</p>
                  <div className="border-t border-[#EDE8E0] pt-4 flex justify-between items-center">
                    <span className="font-medium text-sm">{review.name}</span>
                    <span className="text-xs text-[#1A1714]/35">{review.date}</span>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 md:py-40 px-6 bg-[#C4956A] text-[#F8F4EF]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 text-center">
            <FadeSection delay={0}>
              <div>
                <div className="text-4xl md:text-5xl lg:text-6xl font-light mb-3" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                  <AnimatedCounter end={8} suffix=" лет" />
                </div>
                <p className="text-xs tracking-wider text-[#F8F4EF]/60 uppercase">на рынке</p>
              </div>
            </FadeSection>
            <FadeSection delay={100}>
              <div>
                <div className="text-4xl md:text-5xl lg:text-6xl font-light mb-3" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                  <AnimatedCounter end={3} />
                </div>
                <p className="text-xs tracking-wider text-[#F8F4EF]/60 uppercase">ресторана</p>
              </div>
            </FadeSection>
            <FadeSection delay={200}>
              <div>
                <div className="text-4xl md:text-5xl lg:text-6xl font-light mb-3" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                  <AnimatedCounter end={50} suffix="k+" />
                </div>
                <p className="text-xs tracking-wider text-[#F8F4EF]/60 uppercase">гостей в год</p>
              </div>
            </FadeSection>
            <FadeSection delay={300}>
              <div>
                <div className="text-4xl md:text-5xl lg:text-6xl font-light mb-3" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                  <AnimatedCounter end={2} />
                </div>
                <p className="text-xs tracking-wider text-[#F8F4EF]/60 uppercase">звезды Мишлен</p>
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 md:py-52 px-6 relative">
        <PageNumber num="05" />
        <div className="max-w-4xl mx-auto text-center">
          <SectionDivider />
          <FadeSection>
            <div className="flex items-center gap-4 justify-center mb-8">
              <div className="accent-line" />
              <BrushStroke />
            </div>
            <h2
              className="text-5xl md:text-6xl lg:text-7xl font-light mb-6"
              style={{ fontFamily: 'var(--font-cormorant), serif' }}
            >
              Забронируйте столик
            </h2>
            <p className="text-lg md:text-xl text-[#1A1714]/60 mb-12" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
              Откройте для себя вкус настоящей Азии в сердце Москвы
            </p>
            <a
              href="https://t.me/xapsu"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-3 px-12 py-5 text-base tracking-wider"
            >
              <Calendar size={20} />
              Забронировать
            </a>
          </FadeSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-[#EDE8E0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <span
                  className="text-xl font-light tracking-[0.12em]"
                  style={{ fontFamily: 'var(--font-cormorant), serif' }}
                >
                  MIZUNA
                </span>
                <SakuraIcon size={20} className="text-[#C4956A] sakura-slow" />
              </div>
              <p className="text-sm text-[#1A1714]/50 leading-relaxed">
                Премиальная паназиатская кухня в Москве. Япония, Таиланд и Китай на одной тарелке.
              </p>
            </div>

            <div>
              <h4 className="text-xs tracking-wider mb-6 text-[#1A1714]/40 uppercase">Навигация</h4>
              <ul className="space-y-3 text-sm text-[#1A1714]/60">
                <li><a href="#philosophy" className="hover:text-[#C4956A] transition-colors cursor-pointer">Философия</a></li>
                <li><a href="#restaurants" className="hover:text-[#C4956A] transition-colors cursor-pointer">Рестораны</a></li>
                <li><a href="#menu" className="hover:text-[#C4956A] transition-colors cursor-pointer">Меню</a></li>
                <li><a href="#chef" className="hover:text-[#C4956A] transition-colors cursor-pointer">Шеф-повар</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs tracking-wider mb-6 text-[#1A1714]/40 uppercase">Контакты</h4>
              <ul className="space-y-3 text-sm text-[#1A1714]/60">
                <li className="flex items-center gap-2">
                  <Phone size={14} className="text-[#C4956A]" />
                  <a href="tel:+749512345678" className="hover:text-[#C4956A] transition-colors cursor-pointer">+7 (495) 123-45-67</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={14} className="text-[#C4956A]" />
                  <a href="mailto:info@mizuna.ru" className="hover:text-[#C4956A] transition-colors cursor-pointer">info@mizuna.ru</a>
                </li>
                <li className="flex items-center gap-2">
                  <Instagram size={14} className="text-[#C4956A]" />
                  <a href="https://t.me/xapsu" target="_blank" rel="noopener noreferrer" className="hover:text-[#C4956A] transition-colors cursor-pointer">@mizuna.msk</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs tracking-wider mb-6 text-[#1A1714]/40 uppercase">Рестораны</h4>
              <ul className="space-y-3 text-sm text-[#1A1714]/60">
                <li>Патриаршие</li>
                <li>Москва-Сити</li>
                <li>Барвиха</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-[#EDE8E0] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#1A1714]/40">
            <p>2024 MIZUNA. Все права защищены.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-[#C4956A] transition-colors cursor-pointer">Политика конфиденциальности</a>
              <a href="#" className="hover:text-[#C4956A] transition-colors cursor-pointer">Условия использования</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
