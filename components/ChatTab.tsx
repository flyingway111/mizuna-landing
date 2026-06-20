'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';

type Message = {
  id: number;
  role: 'user' | 'assistant';
  text: string;
};

const initialMessages: Message[] = [
  {
    id: 1,
    role: 'assistant',
    text: 'Привет! Я AI-тренер IRON CLUB. Помогу подобрать программу тренировок, ответить на вопросы о питании и помочь достичь твоих целей. С чего начнём?',
  },
];

const suggestions = [
  'Какие есть абонементы?',
  'Как записаться?',
  'Расписание тренировок?',
  'Где вы находитесь?',
];

const mockReplies: Record<string, string> = {
  'Какие есть абонементы?':
    'У нас 3 тарифа:\n\n• Старт — 2 900₽/мес: зал + групповые (2/нед) + кардио\n• Про — 4 900₽/мес: безлимит + 1 персоналка + сауна\n• Элит — 7 900₽/мес: 4 персоналки + план питания + приоритет\n\nПопулярнее всего тариф «Про» — оптимальное соотношение цены и возможностей!',
  'Как записаться?':
    'Записаться очень просто! Нажмите кнопку «Записаться» на главном экране — заполните имя и телефон, и наш менеджер перезвонит в течение 10 минут для подтверждения.',
  'Расписание тренировок?':
    'Расписание доступно в отдельной вкладке «Расписание» в нижнем меню. Там вы найдёте занятия на каждый день недели: Силовые, Кардио, Йога, Бокс, Crossfit и Stretching.',
  'Где вы находитесь?':
    'IRON CLUB находится по адресу: ул. Спортивная, 15. Работаем 24/7 — вы можете прийти в любое удобное время! Ближайшее метро — Спортивная (3 мин пешком).',
};

export default function ChatTab() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), role: 'user', text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply =
        mockReplies[text.trim()] ||
        'Хороший вопрос! Для подробной консультации рекомендую записаться к нашему тренеру. Они помогут разработать персональный план именно под ваши цели.';
      setIsTyping(false);
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'assistant', text: reply }]);
    }, 1100);
  };

  return (
    <div className="flex flex-col animate-tab-in" style={{ height: 'calc(100dvh - 64px)' }}>
      {/* Suggestions */}
      <div className="flex-shrink-0 px-4 pt-3 pb-2">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => sendMessage(s)}
              className="flex-shrink-0 text-xs bg-[#151515] border border-[#252525] text-[#CCCCCC] px-3.5 py-2 rounded-full whitespace-nowrap active:scale-95 transition-all"
              style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)' }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-2 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-end gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div
              className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${
                msg.role === 'assistant' ? 'bg-[#FF6B00]' : 'bg-[#222]'
              }`}
            >
              {msg.role === 'assistant' ? (
                <Bot size={14} className="text-white" />
              ) : (
                <User size={14} className="text-[#888]" />
              )}
            </div>
            <div
              className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                msg.role === 'assistant'
                  ? 'bg-[#161616] text-[#F0F0F0] rounded-bl-sm border border-[#252525]'
                  : 'bg-[#FF6B00] text-white rounded-br-sm'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-end gap-2">
            <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#FF6B00] flex items-center justify-center">
              <Bot size={14} className="text-white" />
            </div>
            <div className="bg-[#161616] border border-[#252525] px-4 py-3 rounded-2xl rounded-bl-sm">
              <div className="flex gap-1 items-center h-4">
                <span className="w-2 h-2 bg-[#555] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-[#555] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-[#555] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 px-4 pb-4 pt-2 border-t border-[#181818] bg-[#0A0A0A]">
        <form
          onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
          className="flex gap-2 items-center"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Напишите сообщение..."
            className="flex-1 bg-[#141414] border border-[#252525] text-white text-sm rounded-xl px-4 py-3 outline-none focus:border-[#FF6B00]/50 placeholder-[#444] transition-colors"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="w-11 h-11 rounded-xl bg-[#FF6B00] flex items-center justify-center flex-shrink-0 disabled:opacity-35 active:scale-95 transition-all orange-glow-sm"
          >
            <Send size={17} className="text-white" />
          </button>
        </form>
      </div>
    </div>
  );
}
