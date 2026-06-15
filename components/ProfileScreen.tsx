'use client';

import { useState } from 'react';
import { ChevronRight, UserRound, Wallet, Clock3, Database, ShieldCheck, FileDown, Fingerprint } from 'lucide-react';
import BottomNav from './BottomNav';

type Screen = 'home' | 'services' | 'more' | 'profile';

interface ProfileScreenProps {
  onNavigate: (screen: Screen) => void;
}

const listItems = [
  { icon: Database, label: 'Төрд байгаа миний мэдээлэл', bg: 'bg-[#fff0e9]', color: 'text-[#ff794d]' },
  { icon: Wallet, label: 'Цахим хэтэвч', bg: 'bg-[#e6faff]', color: 'text-[#0ea5e9]' },
  { icon: Clock3, label: 'Үйлчилгээний түүх', bg: 'bg-[#eef8ff]', color: 'text-[#42a5f5]' },
];

export default function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#eef5fb] pb-[96px] text-[#20293a]">
      <div className="absolute inset-x-0 top-0 h-[320px] bg-gradient-to-b from-[#dff2ff] via-[#edf8ff] to-[#eef5fb]" />
      <div className="absolute -right-16 top-[255px] h-[70px] w-[120px] rounded-full bg-[#c7e7a7]/60 blur-[1px]" />
      <div className="absolute -left-12 top-[310px] h-[95px] w-[170px] rounded-full bg-white/40 blur-2xl" />

      <div className="relative px-[22px] pt-[74px]">
        <div className="overflow-hidden rounded-[18px] bg-white shadow-[0_5px_18px_rgba(60,94,128,0.09)] animate-float-up">
          <button className="flex w-full items-center gap-3 px-[14px] py-[12px] text-left">
            <div className="relative h-[46px] w-[46px] shrink-0 overflow-hidden rounded-full bg-[#e9f3ff] ring-1 ring-[#dcecff]">
              <div className="flex h-full w-full items-center justify-center bg-white">
                <UserRound className="h-[29px] w-[29px] text-[#0b73ef]" />
              </div>
              <div className="absolute -bottom-[3px] -right-[3px] h-[19px] w-[19px] rounded-full bg-[#eaf2ff] ring-2 ring-white" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[17px] font-bold leading-[1.05] tracking-[-0.2px] text-[#0878ff]">
                Б. Эрдэнэтөгөлдөр
              </p>
              <p className="mt-[5px] truncate text-[13px] font-medium leading-none text-[#2f3849]/80">
                user@example.mn
              </p>
            </div>

            <ChevronRight className="h-[27px] w-[27px] text-[#6b7788]" />
          </button>

          <div className="h-px bg-[#e7edf4]" />

          <div className="relative px-[14px] py-[14px]">
            <p className="pr-[54px] text-[17px] font-medium leading-[1.42] tracking-[-0.15px] text-[#3b4555]">
              Та нийт <span className="font-extrabold text-[#0878ff]">2</span> үйлчилгээ авч дараах хэмнэлтийг хийсэн байна.
            </p>

            <button className="absolute right-[14px] top-[18px] flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#f4f9ff] text-[#0878ff]">
              <ChevronRight className="h-[27px] w-[27px] rotate-90" />
            </button>
          </div>
        </div>

        <section className="mt-[26px] animate-float-up" style={{ animationDelay: '0.06s' }}>
          <div className="mb-[17px] flex items-center justify-between">
            <h2 className="text-[22px] font-extrabold leading-none tracking-[-0.35px] text-[#20293a]">
              Миний бичиг баримтууд
            </h2>

            <button className="rounded-full bg-white px-[18px] py-[9px] text-[15px] font-bold text-[#48556a] shadow-sm">
              Шинэчлэх
            </button>
          </div>

          <button
            onClick={() => setFlipped(v => !v)}
            className="group block w-full text-left [perspective:1300px]"
            aria-label="Flip custom card"
          >
            <div className={`relative mx-auto h-[174px] w-[calc(100%+34px)] -translate-x-[17px] transition-transform duration-[850ms] ease-in-out [transform-style:preserve-3d] ${flipped ? '[transform:rotateY(180deg)]' : ''}`}>
              <CustomCardFront />
              <CustomCardBack />
            </div>
          </button>
        </section>

        <button className="mx-auto mt-[22px] block w-[238px] rounded-[16px] bg-white py-[15px] text-[17px] font-extrabold tracking-[-0.2px] text-[#0878ff] shadow-[0_5px_15px_rgba(70,100,140,0.08)] animate-float-up" style={{ animationDelay: '0.12s' }}>
          Бүх бичиг баримтыг харах
        </button>

        <div className="mt-[26px] space-y-[13px] animate-float-up" style={{ animationDelay: '0.18s' }}>
          {listItems.map((item) => (
            <button
              key={item.label}
              className="flex h-[72px] w-full items-center gap-[14px] rounded-[18px] bg-white px-[17px] shadow-[0_4px_16px_rgba(61,93,122,0.065)]"
            >
              <div className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[15px] ${item.bg}`}>
                <item.icon className={`h-[23px] w-[23px] ${item.color}`} />
              </div>

              <span className="flex-1 text-left text-[18px] font-bold leading-[1.1] tracking-[-0.35px] text-[#263244]">
                {item.label}
              </span>

              <ChevronRight className="h-[27px] w-[27px] shrink-0 text-[#677487]" />
            </button>
          ))}
        </div>
      </div>

      <BottomNav active="profile" onNavigate={onNavigate} />
    </div>
  );
}

function CustomCardFront() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[14px] bg-[#fff1dc] shadow-[0_7px_18px_rgba(69,87,112,0.15)] [backface-visibility:hidden]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_86%_15%,rgba(255,255,255,.86)_0,rgba(255,255,255,.86)_11%,transparent_12%),radial-gradient(circle_at_18%_96%,rgba(255,221,169,.48)_0,rgba(255,221,169,.48)_24%,transparent_25%)]" />
      <div className="absolute right-[-52px] top-[-42px] h-[158px] w-[158px] rounded-full border-[13px] border-white/55" />
      <div className="absolute left-0 top-0 h-full w-[58px] bg-white/68" />

      <div className="absolute left-[10px] top-[22px] h-[94px] w-[44px] rounded-[7px] bg-white shadow-inner">
        <div className="h-[25px] rounded-t-[7px] bg-gradient-to-r from-[#f44336] via-[#1f65d6] to-[#e83a52]" />
        <div className="mx-auto mt-[10px] h-[38px] w-[26px] rounded-full bg-[#d6e7ff]" />
      </div>

      <div className="relative z-10 px-[72px] py-[18px]">
        <div className="flex items-center gap-[7px]">
          <div className="h-[22px] w-[38px] rounded-sm bg-gradient-to-r from-[#f03232] via-[#1a66dc] to-[#e43a55]" />
          <div>
            <p className="text-[11.5px] font-black leading-none tracking-[-0.15px] text-[#116aa4]">
              ТАНЫ CUSTOM CARD
            </p>
            <p className="mt-[4px] text-[8px] font-bold leading-none text-[#116aa4]/70">
              CUSTOM FRONT SIDE
            </p>
          </div>
        </div>

        <div className="mt-[11px] grid grid-cols-[72px_1fr] gap-[10px]">
          <div className="flex h-[82px] items-end justify-center overflow-hidden rounded-[9px] bg-gradient-to-b from-[#dbeafe] to-[#f8fafc] shadow-inner">
            <UserRound className="h-[58px] w-[58px] text-[#2563eb]/50" />
          </div>

          <div className="space-y-[2px] pt-[1px]">
            <p className="text-[7.8px] font-bold leading-none text-[#34627e]">Овог / Family name</p>
            <p className="text-[12px] font-extrabold leading-[1.05] text-[#1c293b]">НЭР СОЛИХ</p>
            <p className="text-[7.8px] font-bold leading-none text-[#34627e]">Нэр / Given name</p>
            <p className="text-[12px] font-extrabold leading-[1.05] text-[#1c293b]">YOUR NAME</p>
            <div className="flex gap-[9px] pt-[2px] text-[7.3px] font-semibold text-[#4d6478]">
              <span>2009/01/22</span>
              <span>MP000000</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[16px] right-[17px] h-[43px] w-[76px] rounded-[7px] border border-[#c0d2e6] bg-white/38" />
      <Fingerprint className="absolute bottom-[17px] right-[32px] h-[43px] w-[43px] text-[#1d4ed8]/33" />
    </div>
  );
}

function CustomCardBack() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[14px] bg-[#f7ead4] shadow-[0_7px_18px_rgba(69,87,112,0.15)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
      <div className="absolute inset-x-0 top-[22px] h-[36px] bg-[#2f3b4d]" />
      <div className="absolute left-[22px] right-[22px] top-[74px] h-[45px] rounded-[6px] bg-white/75 shadow-inner" />
      <div className="absolute left-[22px] top-[132px] h-[22px] w-[78%] rounded bg-[#2f3b4d]/80" />
      <div className="absolute left-[22px] top-[160px] h-[8px] w-[56%] rounded bg-[#2f3b4d]/45" />

      <div className="absolute bottom-[17px] right-[22px] flex h-[48px] w-[48px] items-center justify-center rounded-[11px] border border-[#b7c5d8] bg-white/60">
        <FileDown className="h-[27px] w-[27px] text-[#0b73ef]/65" />
      </div>

      <div className="absolute bottom-[24px] left-[22px] text-[9.5px] font-bold leading-tight text-[#39506a]">
        <p>BACK SIDE PLACEHOLDER</p>
        <p className="mt-[3px] text-[8px] text-[#64748b]">Лого, нэр, зураг дараа нь солино</p>
      </div>

      <ShieldCheck className="absolute right-[22px] top-[70px] h-[36px] w-[36px] text-[#0b73ef]/45" />
    </div>
  );
}
