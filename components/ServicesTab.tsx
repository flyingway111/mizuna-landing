'use client';

import { useState } from 'react';
import { Dumbbell, Check, Zap, Crown } from 'lucide-react';
import SignupModal from './SignupModal';

const plans = [
  {
    name: 'Старт',
    price: '2 900',
    period: 'мес',
    icon: Dumbbell,
    popular: false,
    features: [
      'Доступ к тренажёрному залу',
      'Групповые занятия (2/нед)',
      'Раздевалка и душ',
      'Кардио-зона',
    ],
  },
  {
    name: 'Про',
    price: '4 900',
    period: 'мес',
    icon: Zap,
    popular: true,
    features: [
      'Всё из тарифа Старт',
      'Безлимитные групповые занятия',
      '1 персональная тренировка/мес',
      'Доступ к сауне',
      'Составление программы',
    ],
  },
  {
    name: 'Элит',
    price: '7 900',
    period: 'мес',
    icon: Crown,
    popular: false,
    features: [
      'Всё из тарифа Про',
      '4 персональные тренировки/мес',
      'Персональный тренер',
      'Nutrition-план питания',
      'Приоритетная запись',
      'Гостевые визиты (2/мес)',
    ],
  },
];

export default function ServicesTab() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="tab-content scrollbar-hide px-4 pt-6 pb-6 animate-tab-in">
      <div className="mb-5">
        <h2 className="text-white font-black text-2xl">Тарифы</h2>
        <p className="text-sm text-[#888] mt-1">Выберите подходящий план</p>
      </div>

      <div className="flex flex-col gap-4">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <div
              key={plan.name}
              className="relative rounded-2xl p-5 transition-all"
              style={{
                background: plan.popular ? '#141414' : '#111',
                border: plan.popular ? '1px solid rgba(255,107,0,0.5)' : '1px solid #1E1E1E',
                boxShadow: plan.popular
                  ? '0 0 28px rgba(255,107,0,0.18), inset 0 1px 0 rgba(255,107,0,0.12)'
                  : 'inset 0 1px 0 rgba(255,255,255,0.03)',
              }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#FF6B00] text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide"
                    style={{ boxShadow: '0 0 12px rgba(255,107,0,0.5)' }}
                  >
                    Популярный
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: plan.popular ? '#FF6B00' : 'rgba(255,107,0,0.12)',
                      boxShadow: plan.popular ? '0 0 14px rgba(255,107,0,0.4)' : 'none',
                    }}
                  >
                    <Icon size={20} className={plan.popular ? 'text-white' : 'text-[#FF6B00]'} />
                  </div>
                  <span className="text-white font-black text-lg">{plan.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-white font-black text-2xl">{plan.price}₽</span>
                  <span className="text-[#666] text-sm">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-2.5 mb-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: plan.popular ? '#FF6B00' : 'rgba(255,107,0,0.15)',
                        border: plan.popular ? 'none' : '1px solid rgba(255,107,0,0.3)',
                      }}
                    >
                      <Check size={10} className="text-white" strokeWidth={3} />
                    </div>
                    <span className="text-[#BBBBBB] text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setModalOpen(true)}
                className="w-full py-3.5 rounded-xl font-bold text-sm transition-all active:scale-95"
                style={{
                  background: plan.popular ? '#FF6B00' : 'transparent',
                  color: plan.popular ? 'white' : '#FF6B00',
                  border: plan.popular ? 'none' : '1px solid rgba(255,107,0,0.35)',
                  boxShadow: plan.popular ? '0 0 18px rgba(255,107,0,0.4)' : 'none',
                }}
              >
                Выбрать план
              </button>
            </div>
          );
        })}
      </div>

      <SignupModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
