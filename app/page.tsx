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

function HeroTitle({ text }: { text: string }) {
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => {
    text.split('').forEach((_, i) => {
      setTimeout(() => setRevealedCount(i + 1), 650 + i * 110);
    });
  }, [text]);

  return (
    <span>
      {text.split('').map((letter, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'bottom',
            paddingBottom: '0.06em',
            marginBottom: '-0.06em',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              transform: revealedCount > i ? 'translateY(0)' : 'translateY(115%)',
              transition: 'transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {letter}
          </span>
        </span>
      ))}
    </span>
  );
}

const kanjiDecorators = ['料理', '鴨', '抹茶', '刺身'];

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [sakuraHover, setSakuraHover] = useState(false);
  const [activeCategory, setActiveCategory] = useState('ВСЕ');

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
      tags: ['Морепродукты', 'Без глютена'],
      category: 'СУШИ',
      image: 'https://picsum.photos/seed/tuna-tartare-yuzu/600/400',
    },
    {
      name: 'Роллы с лобстером-темпура',
      price: '3 600 ₽',
      desc: 'Лобстер темпура, авокадо, огурец, икра летучей рыбы, острый юдзу-майонез. 8 штук.',
      kanji: '龍',
      badge: 'Хит',
      tags: ['Морепродукты', 'Глютен'],
      category: 'СУШИ',
      image: 'https://picsum.photos/seed/lobster-roll-tempura/600/400',
    },
    {
      name: 'Сашими ассорти',
      price: '4 100 ₽',
      desc: 'Тунец, лосось, гребешок, хамачи, осьминог. 15 кусков, подача на каменном плато.',
      kanji: '盛',
      tags: ['Морепродукты', 'Без глютена'],
      category: 'СУШИ',
      image: 'https://picsum.photos/seed/sashimi-platter-stone/600/400',
    },
    {
      name: 'Том Ям с морепродуктами',
      price: '1 900 ₽',
      desc: 'Тигровые креветки, мидии, кальмар, кокосовое молоко, галангал, лемонграсс, листья кафрского лайма.',
      kanji: '汁',
      tags: ['Морепродукты', 'Острое'],
      category: 'ГОРЯЧЕЕ',
      image: 'https://picsum.photos/seed/tom-yam-coconut-thai/600/400',
    },
    {
      name: 'Утка по-пекински 24 часа',
      price: '4 200 ₽',
      desc: 'Утка маринуется 24 часа, запекается до хрустящей корочки. Подаётся с хойсином, огурцом и блинчиками маньтоу.',
      kanji: '鴨',
      badge: 'Хит',
      tags: ['Глютен'],
      category: 'ГОРЯЧЕЕ',
      image: 'https://picsum.photos/seed/peking-duck-crispy-beijing/600/400',
    },
    {
      name: 'Вагю на гриле бинчотан',
      price: '6 800 ₽',
      desc: 'Мраморная говядина А5, маринад мисо-терияки, острый дайкон, листья шисо, соль мальдон.',
      kanji: '牛',
      tags: ['Без глютена'],
      category: 'ГОРЯЧЕЕ',
      image: 'https://picsum.photos/seed/wagyu-binchotan-miso/600/400',
    },
    {
      name: 'Дим-сам ассорти',
      price: '1 400 ₽',
      desc: 'Шумай с гребешком, харгао с креветкой, поджаренные гёдза с курицей. 6 штук на бамбуковом пароваре.',
      kanji: '餃',
      tags: ['Глютен', 'Морепродукты'],
      category: 'ЗАКУСКИ',
      image: 'https://picsum.photos/seed/dim-sum-bamboo-steamer/600/400',
    },
    {
      name: 'Мисо-суп с тофу',
      price: '680 ₽',
      desc: 'Мисо из соевых бобов, нежный тофу, водоросли вакамэ, зелёный лук, хрустящий нори.',
      kanji: '味',
      tags: ['Веганское'],
      category: 'ЗАКУСКИ',
      image: 'https://picsum.photos/seed/miso-soup-tofu-wakame/600/400',
    },
    {
      name: 'Матча крем-брюле',
      price: '980 ₽',
      desc: 'Матча церемониального класса из Удзи, ваниль Мадагаскар, карамельная корочка, мороженое юдзу.',
      kanji: '抹茶',
      tags: ['Без глютена', 'Вегетарианское'],
      category: 'ДЕСЕРТЫ',
      image: 'https://picsum.photos/seed/matcha-creme-brulee-uji/600/400',
    },
    {
      name: 'Паннакотта с личи',
      price: '780 ₽',
      desc: 'Кокосовая паннакотта, свежий личи, гель из розовой воды, лепестки сакуры, мусс из манго.',
      kanji: '白',
      tags: ['Без глютена', 'Вегетарианское'],
      category: 'ДЕСЕРТЫ',
      image: 'https://picsum.photos/seed/panna-cotta-lychee-sakura/600/400',
    },
  ];

  const menuCategories = ['ВСЕ', 'СУШИ', 'ГОРЯЧЕЕ', 'ЗАКУСКИ', 'ДЕСЕРТЫ'];
  const filteredDishes = activeCategory === 'ВСЕ' ? dishes : dishes.filter(d => d.category === activeCategory);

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
    <div className="min-h-screen bg-[#0A0705] text-[#F8F4EF]">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0A0705]/90 backdrop-blur-md border-b border-[#2A2218]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span
              className="text-2xl font-light tracking-[0.15em] transition-colors duration-500"
              style={{
                fontFamily: 'var(--font-cormorant), serif',
                color: '#F8F4EF',
              }}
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
            <a
              href="#restaurants"
              className="text-sm transition-colors duration-500 cursor-pointer tracking-wide hover:text-[#C4956A]"
              style={{ color: 'rgba(248,244,239,0.6)' }}
            >
              Рестораны
            </a>
            <a
              href="#menu"
              className="text-sm transition-colors duration-500 cursor-pointer tracking-wide hover:text-[#C4956A]"
              style={{ color: 'rgba(248,244,239,0.6)' }}
            >
              Меню
            </a>
            <a
              href="#chef"
              className="text-sm transition-colors duration-500 cursor-pointer tracking-wide hover:text-[#C4956A]"
              style={{ color: 'rgba(248,244,239,0.6)' }}
            >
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
      <section className="min-h-[100dvh] relative overflow-hidden" style={{ background: '#0A0705' }}>

        {/* VIDEO ZONE — right side, large but treated */}
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[62%] overflow-hidden">

          {/* Video: desaturated, darkened — film look */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              objectPosition: 'center center',
              filter: 'brightness(0.65) saturate(0.52) contrast(1.08)',
            }}
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>

          {/* Film grain — animated noise to kill the AI look */}
          <div className="absolute inset-0 hero-film-grain" />

          {/* Warm sepia tint (amber color grade) */}
          <div
            className="absolute inset-0"
            style={{ background: 'rgba(48,22,4,0.26)', mixBlendMode: 'multiply' }}
          />

          {/* Left edge: video bleeds into the dark background */}
          <div
            className="absolute inset-y-0 left-0"
            style={{
              width: '52%',
              background: 'linear-gradient(to right, #0A0705 0%, rgba(10,7,5,0.9) 28%, rgba(10,7,5,0.5) 58%, rgba(10,7,5,0.08) 85%, transparent 100%)',
            }}
          />

          {/* Corner vignette — natural photographic edge-darkening */}
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 85% 80% at 68% 44%, transparent 28%, rgba(10,7,5,0.48) 100%)',
            }}
          />

          {/* Bottom vignette */}
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{
              height: '50%',
              background: 'linear-gradient(to bottom, transparent 0%, rgba(10,7,5,0.45) 55%, #0A0705 100%)',
            }}
          />
        </div>

        {/* Bottom fade — dark to cream page */}
        <div
          className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none"
          style={{
            height: '200px',
            background: 'linear-gradient(to bottom, transparent 0%, rgba(10,7,5,0.3) 60%, #0A0705 100%)',
          }}
        />

        {/* Sakura petals */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
          <SakuraPetal size={44} className="petal-1 absolute left-[8%] top-0" />
          <SakuraPetal size={32} className="petal-2 absolute left-[22%] top-0" />
          <SakuraPetal size={52} className="petal-3 absolute right-[15%] top-0" />
          <SakuraPetal size={36} className="petal-4 absolute right-[32%] top-0" />
          <SakuraPetal size={28} className="petal-5 absolute left-[45%] top-0" />
          <SakuraPetal size={40} className="petal-6 absolute right-[5%] top-0" />
          <SakuraPetal size={24} className="petal-7 absolute left-[60%] top-0" />
        </div>

        {/* LEFT: Content */}
        <div className="relative z-10 flex flex-col justify-between min-h-[100dvh] pt-36 pb-20 px-8 md:px-14 lg:px-20 w-full lg:w-[54%]">

          {/* Ghost kanji */}
          <div
            className="absolute bottom-[8%] left-0 select-none pointer-events-none kanji-ghost leading-none"
            style={{
              fontFamily: 'var(--font-cormorant), serif',
              color: '#F8F4EF',
              fontSize: 'clamp(200px, 28vw, 400px)',
            }}
          >
            美
          </div>

          {/* Tagline */}
          <p className="hero-tagline text-[#C4956A] text-[11px] tracking-[0.4em] uppercase font-light">
            Паназиатская кухня · Москва
          </p>

          {/* Title + divider + subtitle */}
          <div>
            <h1
              className="font-light leading-[0.88] tracking-[0.04em] whitespace-nowrap"
              style={{
                fontFamily: 'var(--font-cormorant), serif',
                fontSize: 'clamp(64px, 8.5vw, 140px)',
                color: '#F8F4EF',
              }}
            >
              <HeroTitle text="MIZUNA" />
            </h1>

            <div className="mt-7 mb-8 flex items-center gap-4">
              <div className="hero-rule" />
              <SakuraIcon
                size={17}
                className={`text-[#C4956A] flex-shrink-0 cursor-pointer hover:text-[#D4A57A] transition-colors ${
                  sakuraHover ? 'sakura-fast' : 'sakura-slow'
                }`}
                onMouseEnter={() => setSakuraHover(true)}
                onMouseLeave={() => setSakuraHover(false)}
              />
            </div>

            <p
              className="hero-subtitle font-light leading-[1.75] max-w-[300px]"
              style={{
                fontFamily: 'var(--font-cormorant), serif',
                fontSize: 'clamp(17px, 1.4vw, 22px)',
                color: 'rgba(248, 244, 239, 0.55)',
              }}
            >
              Японская точность.<br />
              Тайская смелость.<br />
              Китайская глубина.
            </p>
          </div>

          {/* CTA */}
          <div className="hero-cta flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <a
              href="https://t.me/xapsu"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              Забронировать столик
              <ChevronRight size={16} />
            </a>
            <span
              className="text-[11px] tracking-[0.2em] uppercase"
              style={{ color: 'rgba(248,244,239,0.25)' }}
            >
              3 ресторана в Москве
            </span>
          </div>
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
                  className="text-3xl md:text-4xl lg:text-5xl font-light italic leading-tight text-[#F8F4EF]/90"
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
                <p className="text-base md:text-lg text-[#F8F4EF]/60 leading-relaxed">
                  Мы не просто готовим еду — мы создаём опыт. Наши шеф-повара изучили техники трёх кулинарных столиц Азии, чтобы объединить их в гармоничном симбиозе. Японская точность в нарезке, тайская смелость в специях, китайская глубина в техниках — каждый элемент продуман до мелочей.
                </p>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* Restaurants Section */}
      <section className="py-32 md:py-40 px-6 border-t border-[#2A2218] relative" id="restaurants">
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
              <p className="text-[#F8F4EF]/50 max-w-lg">
                Три уникальных локации, каждая со своим характером и атмосферой
              </p>
            </div>
          </FadeSection>

          <div className="grid md:grid-cols-3 gap-8">
            {restaurants.map((restaurant, index) => (
              <FadeSection key={restaurant.name} delay={index * 150}>
                <div className="bg-[#181410] p-8 restaurant-card border-slide relative overflow-hidden flex flex-col gap-6">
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
                    <p className="text-sm text-[#F8F4EF]/50 leading-relaxed">{restaurant.desc}</p>
                  </div>
                  <div className="space-y-3 text-sm text-[#F8F4EF]/60 relative z-10">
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
      <section className="py-32 md:py-40 px-6 bg-[#0D0B08] relative" id="menu">
        <PageNumber num="03" />
        <div className="max-w-7xl mx-auto">
          <FadeSection>
            <div className="mb-12">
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
              <p className="text-[#F8F4EF]/50 max-w-lg">
                Фирменные блюда от наших шеф-поваров
              </p>
            </div>

            {/* Category filter tabs */}
            <div className="flex flex-wrap gap-2 mb-12">
              {menuCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="text-[10px] tracking-[0.25em] uppercase px-5 py-2.5 transition-all duration-300 cursor-pointer"
                  style={{
                    border: '1px solid',
                    borderRadius: '2px',
                    borderColor: activeCategory === cat ? '#C4956A' : '#D5CFC5',
                    background: activeCategory === cat ? '#C4956A' : 'transparent',
                    color: activeCategory === cat ? '#F8F4EF' : 'rgba(248,244,239,0.4)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {filteredDishes.map((dish, index) => (
              <FadeSection key={dish.name} delay={index * 80}>
                <div className="dish-card bg-[#181410] border border-[#2A2218] overflow-hidden group flex flex-col">

                  {/* Kanji header — visual identity of the dish */}
                  <div
                    className="relative flex items-center justify-center overflow-hidden"
                    style={{
                      height: '130px',
                      background: 'linear-gradient(135deg, #1A1410 0%, #231B13 100%)',
                    }}
                  >
                    {/* Large kanji — main visual */}
                    <span
                      className="select-none pointer-events-none leading-none transition-transform duration-500 group-hover:scale-110"
                      style={{
                        fontFamily: 'var(--font-cormorant), serif',
                        fontSize: 'clamp(72px, 7vw, 100px)',
                        color: '#C4956A',
                        opacity: 0.55,
                      }}
                    >
                      {dish.kanji}
                    </span>

                    {/* Badge */}
                    {dish.badge && (
                      <span
                        className="absolute top-3 left-3 text-[10px] tracking-wider uppercase px-2.5 py-1 bg-[#C4956A] text-[#F8F4EF] font-medium"
                        style={{ borderRadius: '2px' }}
                      >
                        {dish.badge}
                      </span>
                    )}

                    {/* Category label */}
                    <span
                      className="absolute bottom-3 right-3 text-[9px] tracking-[0.25em] uppercase"
                      style={{ color: 'rgba(248,244,239,0.25)' }}
                    >
                      {dish.category}
                    </span>
                  </div>

                  {/* Card body */}
                  <div className="p-5 flex flex-col gap-3 flex-1">
                    <div className="flex justify-between items-start gap-3">
                      <h3
                        className="text-lg font-light leading-tight"
                        style={{ fontFamily: 'var(--font-cormorant), serif' }}
                      >
                        {dish.name}
                      </h3>
                      <span
                        className="text-[#C4956A] font-light whitespace-nowrap text-base flex-shrink-0"
                        style={{ fontFamily: 'var(--font-cormorant), serif' }}
                      >
                        {dish.price}
                      </span>
                    </div>
                    <p className="text-xs text-[#F8F4EF]/45 leading-relaxed flex-1">{dish.desc}</p>
                    <div className="flex gap-1.5 flex-wrap pt-1">
                      {dish.tags.map(tag => (
                        <span
                          key={tag}
                          className="text-[9px] tracking-wide uppercase px-2 py-0.5 border border-[#3A3228] text-[#F8F4EF]/30"
                          style={{ borderRadius: '2px' }}
                        >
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
            <div className="mt-14 text-center">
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
              <div className="aspect-square flex items-center justify-center relative bg-[#181410] rounded-3xl">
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0705] via-transparent to-transparent rounded-3xl" />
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
                <p className="text-lg text-[#F8F4EF]/70 mb-8" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                  Бренд-шеф MIZUNA
                </p>
                <p className="text-[#F8F4EF]/60 leading-relaxed mb-10">
                  Обучался в Токио под руководством мастера суши Кендзиро Окамото. После 12 лет работы в Японии и Таиланде открыл MIZUNA в Москве. Его философия — сохранять подлинность азиатских техник, адаптируя их к лучшим российским продуктам.
                </p>

                <blockquote className="border-l-2 border-[#C4956A] pl-5 mb-10 italic text-[#F8F4EF]/50 text-lg leading-relaxed" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                  «Я готовлю не рецепты — я воссоздаю воспоминания о том, как пахнет утро в Токио и вечер в Бангкоке.»
                </blockquote>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { place: 'Ryugin', city: 'Токио', years: '2005–2014' },
                    { place: 'Nahm', city: 'Бангкок', years: '2014–2017' },
                    { place: 'MIZUNA', city: 'Москва', years: '2017 — н.в.' },
                  ].map(item => (
                    <div key={item.place} className="bg-[#181410] rounded-2xl p-4 text-center">
                      <div className="text-base font-medium mb-1" style={{ fontFamily: 'var(--font-cormorant), serif' }}>{item.place}</div>
                      <div className="text-xs text-[#C4956A] mb-1">{item.city}</div>
                      <div className="text-xs text-[#F8F4EF]/40">{item.years}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-6 text-[#F8F4EF]/40 text-sm">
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
      <section className="py-32 md:py-40 px-6 bg-[#0D0B08] border-t border-[#2A2218]">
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
              <p className="text-[#F8F4EF]/50">Что говорят те, кто уже побывал у нас</p>
            </div>
          </FadeSection>
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <FadeSection key={review.name} delay={index * 150}>
                <div className="bg-[#181410] p-8 rounded-3xl border border-[#2A2218] flex flex-col gap-5">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="text-[#C4956A]" fill="#C4956A" />
                    ))}
                  </div>
                  <p className="text-[#F8F4EF]/65 leading-relaxed text-sm flex-1">«{review.text}»</p>
                  <div className="border-t border-[#2A2218] pt-4 flex justify-between items-center">
                    <span className="font-medium text-sm">{review.name}</span>
                    <span className="text-xs text-[#F8F4EF]/35">{review.date}</span>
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
            <p className="text-lg md:text-xl text-[#F8F4EF]/60 mb-12" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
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
      <footer className="py-20 px-6 border-t border-[#2A2218]">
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
              <p className="text-sm text-[#F8F4EF]/50 leading-relaxed">
                Премиальная паназиатская кухня в Москве. Япония, Таиланд и Китай на одной тарелке.
              </p>
            </div>

            <div>
              <h4 className="text-xs tracking-wider mb-6 text-[#F8F4EF]/40 uppercase">Навигация</h4>
              <ul className="space-y-3 text-sm text-[#F8F4EF]/60">
                <li><a href="#philosophy" className="hover:text-[#C4956A] transition-colors cursor-pointer">Философия</a></li>
                <li><a href="#restaurants" className="hover:text-[#C4956A] transition-colors cursor-pointer">Рестораны</a></li>
                <li><a href="#menu" className="hover:text-[#C4956A] transition-colors cursor-pointer">Меню</a></li>
                <li><a href="#chef" className="hover:text-[#C4956A] transition-colors cursor-pointer">Шеф-повар</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs tracking-wider mb-6 text-[#F8F4EF]/40 uppercase">Контакты</h4>
              <ul className="space-y-3 text-sm text-[#F8F4EF]/60">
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
              <h4 className="text-xs tracking-wider mb-6 text-[#F8F4EF]/40 uppercase">Рестораны</h4>
              <ul className="space-y-3 text-sm text-[#F8F4EF]/60">
                <li>Патриаршие</li>
                <li>Москва-Сити</li>
                <li>Барвиха</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-[#2A2218] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#F8F4EF]/40">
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

