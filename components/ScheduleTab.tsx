'use client';

import { Calendar } from 'lucide-react';

const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

const schedule: Record<string, { time: string; name: string; trainer: string; type: string }[]> = {
  'Пн': [
    { time: '08:00', name: 'Силовая', trainer: 'Алексей К.', type: 'strength' },
    { time: '10:30', name: 'Йога', trainer: 'Мария С.', type: 'yoga' },
    { time: '19:00', name: 'Crossfit', trainer: 'Дмитрий В.', type: 'crossfit' },
  ],
  'Вт': [
    { time: '07:30', name: 'Кардио', trainer: 'Анна Р.', type: 'cardio' },
    { time: '12:00', name: 'Бокс', trainer: 'Игорь М.', type: 'boxing' },
    { time: '20:00', name: 'Stretching', trainer: 'Мария С.', type: 'stretch' },
  ],
  'Ср': [
    { time: '09:00', name: 'Силовая', trainer: 'Алексей К.', type: 'strength' },
    { time: '11:00', name: 'Йога', trainer: 'Мария С.', type: 'yoga' },
    { time: '18:30', name: 'Кардио', trainer: 'Анна Р.', type: 'cardio' },
  ],
  'Чт': [
    { time: '07:00', name: 'Crossfit', trainer: 'Дмитрий В.', type: 'crossfit' },
    { time: '13:00', name: 'Бокс', trainer: 'Игорь М.', type: 'boxing' },
    { time: '19:30', name: 'Силовая', trainer: 'Алексей К.', type: 'strength' },
  ],
  'Пт': [
    { time: '08:30', name: 'Кардио', trainer: 'Анна Р.', type: 'cardio' },
    { time: '10:00', name: 'Stretching', trainer: 'Мария С.', type: 'stretch' },
    { time: '20:00', name: 'Crossfit', trainer: 'Дмитрий В.', type: 'crossfit' },
  ],
  'Сб': [
    { time: '10:00', name: 'Йога', trainer: 'Мария С.', type: 'yoga' },
    { time: '12:00', name: 'Бокс', trainer: 'Игорь М.', type: 'boxing' },
    { time: '14:00', name: 'Силовая', trainer: 'Алексей К.', type: 'strength' },
  ],
  'Вс': [
    { time: '11:00', name: 'Stretching', trainer: 'Мария С.', type: 'stretch' },
    { time: '13:00', name: 'Кардио', trainer: 'Анна Р.', type: 'cardio' },
  ],
};

const typeColors: Record<string, { bg: string; text: string; dot: string }> = {
  strength: { bg: 'rgba(255,107,0,0.12)', text: '#FF8C3A', dot: '#FF6B00' },
  cardio: { bg: 'rgba(59,130,246,0.12)', text: '#60a5fa', dot: '#3b82f6' },
  yoga: { bg: 'rgba(168,85,247,0.12)', text: '#c084fc', dot: '#a855f7' },
  boxing: { bg: 'rgba(239,68,68,0.12)', text: '#f87171', dot: '#ef4444' },
  crossfit: { bg: 'rgba(234,179,8,0.12)', text: '#facc15', dot: '#eab308' },
  stretch: { bg: 'rgba(34,197,94,0.12)', text: '#4ade80', dot: '#22c55e' },
};

import { useState } from 'react';

export default function ScheduleTab() {
  const today = new Date().getDay();
  const todayIndex = today === 0 ? 6 : today - 1;
  const [selected, setSelected] = useState(days[todayIndex]);

  const classes = schedule[selected] || [];

  return (
    <div className="tab-content scrollbar-hide animate-tab-in">
      <div className="px-4 pt-5 pb-3">
        <div className="flex items-center gap-2 mb-1">
          <Calendar size={18} className="text-[#FF6B00]" />
          <h2 className="text-white font-black text-xl">Расписание</h2>
        </div>
        <p className="text-[#888] text-xs">Еженедельное расписание занятий</p>
      </div>

      {/* Day Selector */}
      <div className="flex gap-2 px-4 overflow-x-auto scrollbar-hide pb-1">
        {days.map((day, i) => {
          const isActive = selected === day;
          const isToday = i === todayIndex;
          return (
            <button
              key={day}
              onClick={() => setSelected(day)}
              className="flex-shrink-0 flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all active:scale-95"
              style={{
                background: isActive ? '#FF6B00' : '#141414',
                border: `1px solid ${isActive ? '#FF6B00' : isToday ? 'rgba(255,107,0,0.35)' : '#2A2A2A'}`,
                boxShadow: isActive ? '0 0 14px rgba(255,107,0,0.4)' : 'none',
              }}
            >
              <span className={`text-[10px] font-semibold ${isActive ? 'text-white' : isToday ? 'text-[#FF6B00]' : 'text-[#666]'}`}>
                {day}
              </span>
              {isToday && (
                <div className={`w-1 h-1 rounded-full ${isActive ? 'bg-white' : 'bg-[#FF6B00]'}`} />
              )}
            </button>
          );
        })}
      </div>

      {/* Classes list */}
      <div className="px-4 mt-4 flex flex-col gap-3 pb-6">
        {classes.length === 0 ? (
          <div className="text-center py-10 text-[#555] text-sm">Занятий нет</div>
        ) : (
          classes.map((cls, i) => {
            const colors = typeColors[cls.type];
            return (
              <div
                key={i}
                className="flex items-center gap-4 rounded-2xl px-4 py-4"
                style={{
                  background: '#111',
                  border: '1px solid #1E1E1E',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.03)',
                }}
              >
                {/* Time */}
                <div className="flex-shrink-0 text-center w-12">
                  <span className="text-white font-bold text-sm">{cls.time}</span>
                </div>

                {/* Divider */}
                <div
                  className="w-0.5 h-10 rounded-full flex-shrink-0"
                  style={{ background: colors.dot, opacity: 0.5 }}
                />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white font-bold text-sm">{cls.name}</span>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{ background: colors.bg, color: colors.text }}
                    >
                      {cls.type === 'strength' ? 'Силы' :
                       cls.type === 'cardio' ? 'Кардио' :
                       cls.type === 'yoga' ? 'Йога' :
                       cls.type === 'boxing' ? 'Бокс' :
                       cls.type === 'crossfit' ? 'WOD' : 'Растяжка'}
                    </span>
                  </div>
                  <span className="text-[#666] text-xs">{cls.trainer}</span>
                </div>

                {/* Dot indicator */}
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: colors.dot, boxShadow: `0 0 6px ${colors.dot}` }}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
