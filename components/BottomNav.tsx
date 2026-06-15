'use client';

import { Home, FileText, QrCode, Briefcase, UserRound } from 'lucide-react';

type Screen = 'home' | 'services' | 'more' | 'profile';

export default function BottomNav({ active, onNavigate }: { active: Screen; onNavigate: (screen: Screen) => void }) {
  const itemClass = (name: Screen) =>
    `flex w-[64px] flex-col items-center justify-center gap-[5px] pt-[12px] pb-[8px] transition ${
      active === name ? 'text-[#0878ff]' : 'text-[#63718a]'
    }`;

  return (
    <div className="fixed bottom-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2">
      <div className="relative h-[88px] rounded-t-[18px] border-t border-[#d9e2f0] bg-white/96 shadow-[0_-8px_22px_rgba(31,80,139,0.10)] backdrop-blur-xl">
        <div className="absolute left-0 right-0 top-0 flex items-start justify-around px-2">
          <button onClick={() => onNavigate('home')} className={itemClass('home')}>
            <Home className="h-[26px] w-[26px] stroke-[1.8]" />
            <span className="text-[14px] font-medium leading-none">Нүүр</span>
          </button>
          <button onClick={() => onNavigate('services')} className={itemClass('services')}>
            <FileText className="h-[26px] w-[26px] stroke-[1.8]" />
            <span className="text-[14px] font-medium leading-none">Үйлчилгээ</span>
          </button>

          <div className="w-[74px]" />

          <button onClick={() => onNavigate('more')} className={itemClass('more')}>
            <Briefcase className="h-[26px] w-[26px] stroke-[1.8]" />
            <span className="text-[14px] font-medium leading-none">Нэмэлт</span>
          </button>
          <button onClick={() => onNavigate('profile')} className={itemClass('profile')}>
            <UserRound className="h-[26px] w-[26px] stroke-[1.8]" />
            <span className="text-[14px] font-medium leading-none">Профайл</span>
          </button>
        </div>

        <button className="absolute left-1/2 top-[-33px] flex h-[78px] w-[78px] -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-[0_7px_22px_rgba(14,107,255,0.30)]">
          <div className="flex h-[62px] w-[62px] items-center justify-center rounded-full bg-gradient-to-b from-[#077fff] to-[#095df7] shadow-inner">
            <QrCode className="h-[34px] w-[34px] text-white" />
          </div>
        </button>
      </div>
    </div>
  );
}
