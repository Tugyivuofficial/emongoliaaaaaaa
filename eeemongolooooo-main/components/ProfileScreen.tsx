'use client';

import { useState } from 'react';
import { ChevronRight, UserRound, Wallet, Clock3, Database, ShieldCheck, FileDown, Fingerprint } from 'lucide-react';
import BottomNav from './BottomNav';

type Screen = 'home' | 'services' | 'more' | 'profile';

interface ProfileScreenProps {
  onNavigate: (screen: Screen) => void;
}

const listItems = [
  { icon: Database, label: 'Төрд байгаа миний мэдээлэл', bg: 'bg-[#fff2ed]', color: 'text-[#ff794d]' },
  { icon: Wallet, label: 'Цахим хэтэвч', bg: 'bg-[#e8faff]', color: 'text-[#0ea5e9]' },
  { icon: Clock3, label: 'Үйлчилгээний түүх', bg: 'bg-[#eef8ff]', color: 'text-[#42a5f5]' },
];

export default function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#eef6ff] pb-[98px] text-[#1f2937]">
      <div className="absolute inset-x-0 top-0 h-[330px] bg-gradient-to-b from-[#dff3ff] via-[#edf8ff] to-[#eef6ff]" />

      <div className="relative px-5 pt-[72px]">
        <div className="overflow-hidden rounded-[18px] bg-white shadow-[0_5px_18px_rgba(60,94,128,0.10)] animate-float-up">
          <button className="flex w-full items-center gap-3 px-4 py-3 text-left">
            <div className="relative h-[48px] w-[48px] shrink-0 rounded-full bg-gradient-to-br from-[#1b7bff] to-[#95ccff] p-[2px]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
                <UserRound className="h-7 w-7 text-[#0b73ef]" />
              </div>
              <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-[#e9f1ff] ring-2 ring-white" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[19px] font-bold leading-tight text-[#1c293b]">
                Б. Эрдэнэтөгөлдөр
              </p>
              <p className="mt-0.5 truncate text-[14px] text-[#3d485a]/80">
                user@example.mn
              </p>
            </div>

            <ChevronRight className="h-7 w-7 text-[#718096]" />
          </button>

          <div className="h-px bg-[#e8edf4]" />

          <div className="relative px-4 py-3.5">
            <p className="pr-12 text-[19px] font-medium leading-[1.35] text-[#3a4353]">
              Та нийт <span className="font-extrabold text-[#007aff]">2</span> үйлчилгээ авч дараах хэмнэлтийг хийсэн байна.
            </p>

            <button className="absolute right-4 top-4 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#f4f9ff] text-[#0878ff]">
              <ChevronRight className="h-7 w-7 rotate-90" />
            </button>
          </div>
        </div>

        <section className="mt-7 animate-float-up" style={{ animationDelay: '0.06s' }}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[24px] font-extrabold tracking-[-0.4px] text-[#1f2937]">
              Миний бичиг баримтууд
            </h2>

            <button className="rounded-full bg-white px-5 py-2.5 text-[16px] font-bold text-[#48556a] shadow-sm">
              Шинэчлэх
            </button>
          </div>

          <button
            onClick={() => setFlipped(v => !v)}
            className="group block w-full text-left [perspective:1200px]"
            aria-label="Flip custom card"
          >
            <div className={`relative mx-auto h-[188px] w-[calc(100%+34px)] -translate-x-[17px] transition-transform duration-700 [transform-style:preserve-3d] ${flipped ? '[transform:rotateY(180deg)]' : ''}`}>
              <CustomCardFront />
              <CustomCardBack />
            </div>
          </button>
        </section>

        <button className="mx-auto mt-5 block w-[250px] rounded-[17px] bg-white py-4 text-[18px] font-extrabold text-[#0878ff] shadow-[0_5px_15px_rgba(70,100,140,0.08)] animate-float-up">
          Бүх бичиг баримтыг харах
        </button>

        <div className="mt-6 space-y-3.5 animate-float-up">
          {listItems.map((item) => (
            <button
              key={item.label}
              className="flex h-[76px] w-full items-center gap-4 rounded-[18px] bg-white px-5 shadow-[0_4px_16px_rgba(61,93,122,0.07)]"
            >
              <div className={`flex h-[46px] w-[46px] items-center justify-center rounded-[15px] ${item.bg}`}>
                <item.icon className={`h-6 w-6 ${item.color}`} />
              </div>

              <span className="flex-1 text-left text-[20px] font-bold tracking-[-0.3px] text-[#263244]">
                {item.label}
              </span>

              <ChevronRight className="h-7 w-7 text-[#677487]" />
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
    <div className="absolute inset-0 overflow-hidden rounded-[15px] bg-[#fff2dd] shadow-[0_7px_18px_rgba(69,87,112,0.16)] [backface-visibility:hidden]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_84%_15%,rgba(255,255,255,.9)_0,rgba(255,255,255,.9)_12%,transparent_13%)]" />
      <div className="absolute left-0 top-0 h-full w-[62px] bg-white/70" />

      <div className="absolute left-3 top-6 h-[98px] w-[46px] rounded-[8px] bg-white shadow-inner">
        <div className="h-7 rounded-t-[8px] bg-gradient-to-r from-[#f44336] via-[#1f65d6] to-[#e83a52]" />
        <div className="mx-auto mt-3 h-10 w-7 rounded-full bg-[#d6e7ff]" />
      </div>

      <div className="relative z-10 px-[76px] py-5">
        <div className="flex items-center gap-2">
          <div className="h-6 w-10 rounded-sm bg-gradient-to-r from-[#f03232] via-[#1a66dc] to-[#e43a55]" />
          <div>
            <p className="text-[13px] font-black leading-none text-[#116aa4]">
              ТАНЫ CUSTOM CARD
            </p>
            <p className="mt-1 text-[9px] font-bold leading-none text-[#116aa4]/70">
              CUSTOM FRONT SIDE
            </p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-[78px_1fr] gap-3">
          <div className="h-[92px] rounded-[9px] bg-gradient-to-b from-[#dbeafe] to-[#f8fafc] shadow-inner flex items-end justify-center overflow-hidden">
            <UserRound className="h-16 w-16 text-[#2563eb]/50" />
          </div>

          <div className="space-y-1 pt-1">
            <p className="text-[9px] font-bold text-[#34627e]">Овог / Family name</p>
            <p className="text-[14px] font-extrabold text-[#1c293b]">НЭР СОЛИХ</p>
            <p className="text-[9px] font-bold text-[#34627e]">Нэр / Given name</p>
            <p className="text-[14px] font-extrabold text-[#1c293b]">YOUR NAME</p>
            <div className="flex gap-3 text-[8px] font-semibold text-[#4d6478]">
              <span>2009/01/22</span>
              <span>MP000000</span>
            </div>
          </div>
        </div>
      </div>

      <Fingerprint className="absolute bottom-5 right-9 h-12 w-12 text-[#1d4ed8]/35" />
    </div>
  );
}

function CustomCardBack() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[15px] bg-[#f7ead4] shadow-[0_7px_18px_rgba(69,87,112,0.16)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
      <div className="absolute inset-x-0 top-6 h-10 bg-[#2f3b4d]" />
      <div className="absolute left-6 top-[82px] right-6 h-12 rounded-[6px] bg-white/75 shadow-inner" />
      <div className="absolute left-6 top-[145px] h-6 w-[78%] rounded bg-[#2f3b4d]/80" />

      <div className="absolute bottom-5 right-6 flex h-14 w-14 items-center justify-center rounded-[12px] border border-[#b7c5d8] bg-white/60">
        <FileDown className="h-8 w-8 text-[#0b73ef]/65" />
      </div>

      <div className="absolute bottom-7 left-6 text-[11px] font-bold text-[#39506a]">
        <p>BACK SIDE PLACEHOLDER</p>
        <p className="mt-1 text-[9px] text-[#64748b]">Лого, нэр, зураг дараа нь солино</p>
      </div>

      <ShieldCheck className="absolute right-6 top-[76px] h-10 w-10 text-[#0b73ef]/45" />
    </div>
  );
}
