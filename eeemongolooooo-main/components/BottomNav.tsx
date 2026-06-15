'use client';

import { Home, FileText, QrCode, Briefcase, UserRound } from 'lucide-react';

type Screen = 'home' | 'services' | 'more' | 'profile';

export default function BottomNav({ active, onNavigate }: { active: Screen; onNavigate: (screen: Screen) => void }) {
  const itemClass = (name: Screen) =>
    `flex w-[68px] flex-col items-center justify-center gap-1 pt-3 pb-2 transition ${
      active === name ? 'text-[#0878ff]' : 'text-[#62708a]'
    }`;

  return (
    <div className="fixed bottom-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2">
      <div className="relative h-[92px] rounded-t-[18px] border-t border-[#d9e2f0] bg-white/95 shadow-[0_-8px_22px_rgba(31,80,139,0.10)] backdrop-blur-xl">
        <div className="absolute left-0 right-0 top-0 flex items-start justify-around px-2">
          <button onClick={() => onNavigate('home')} className={itemClass('home')}>
            <Home className="h-7 w-7 stroke-[1.8]" />
            <span className="text-[15px] font-medium">Нүүр</span>
          </button>
          <button onClick={() => onNavigate('services')} className={itemClass('services')}>
            <FileText className="h-7 w-7 stroke-[1.8]" />
            <span className="text-[15px] font-medium">Үйлчилгээ</span>
          </button>

          <div className="w-[74px]" />

          <button onClick={() => onNavigate('more')} className={itemClass('more')}>
            <Briefcase className="h-7 w-7 stroke-[1.8]" />
            <span className="text-[15px] font-medium">Нэмэлт</span>
          </button>
          <button onClick={() => onNavigate('profile')} className={itemClass('profile')}>
            <UserRound className="h-7 w-7 stroke-[1.8]" />
            <span className="text-[15px] font-medium">Профайл</span>
          </button>
        </div>

        <button className="absolute left-1/2 top-[-34px] flex h-[82px] w-[82px] -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-[0_7px_22px_rgba(14,107,255,0.30)]">
          <div className="flex h-[66px] w-[66px] items-center justify-center rounded-full bg-gradient-to-b from-[#077fff] to-[#095df7] shadow-inner">
            <QrCode className="h-9 w-9 text-white" />
          </div>
        </button>
      </div>
    </div>
  );
}
