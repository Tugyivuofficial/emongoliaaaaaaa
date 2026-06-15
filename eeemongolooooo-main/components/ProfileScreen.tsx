'use client';

import { useState } from 'react';
import { ChevronRight, UserRound, Wallet, Clock3, Database, RefreshCw, ShieldCheck, FileDown, Fingerprint } from 'lucide-react';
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
    <div className="relative min-h-screen overflow-hidden bg-[#eef6ff] pb-[112px] text-[#1f2937]">
      <div className="absolute inset-x-0 top-0 h-[370px] bg-gradient-to-b from-[#dff3ff] via-[#edf8ff] to-[#eef6ff]" />
      <div className="absolute left-[-80px] top-[230px] h-[120px] w-[220px] rounded-full bg-white/35 blur-2xl" />
      <div className="absolute right-[-80px] top-[120px] h-[150px] w-[180px] rounded-full bg-white/50 blur-2xl" />

      <div className="relative px-6 pt-[82px]">
        <div className="overflow-hidden rounded-[18px] bg-white shadow-[0_5px_18px_rgba(60,94,128,0.10)] animate-float-up">
          <button className="flex w-full items-center gap-3 px-4 py-4 text-left">
            <div className="relative h-[60px] w-[60px] shrink-0 rounded-full bg-gradient-to-br from-[#1b7bff] to-[#95ccff] p-[3px]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
                <UserRound className="h-9 w-9 text-[#0b73ef]" />
              </div>
              <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-[#e9f1ff] ring-2 ring-white" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[21px] font-bold leading-tight text-[#1c293b]">Б. Эрдэнэтөгөлдөр</p>
              <p className="mt-1 truncate text-[15px] text-[#3d485a]/80">user@example.mn</p>
            </div>
            <ChevronRight className="h-8 w-8 text-[#718096]" />
          </button>
          <div className="h-px bg-[#e8edf4]" />
          <div className="relative px-4 py-4">
            <p className="pr-14 text-[22px] font-medium leading-[1.35] text-[#3a4353]">Та нийт <span className="font-extrabold text-[#007aff]">2</span> үйлчилгээ авч дараах хэмнэлтийг хийсэн байна.</p>
            <button className="absolute right-4 top-5 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#f4f9ff] text-[#0878ff]"><ChevronRight className="h-8 w-8 rotate-90" /></button>
          </div>
        </div>

        <section className="mt-8 animate-float-up" style={{ animationDelay: '0.06s' }}>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-[27px] font-extrabold tracking-[-0.5px] text-[#1f2937]">Миний бичиг баримтууд</h2>
            <button className="rounded-full bg-white px-6 py-3 text-[18px] font-bold text-[#48556a] shadow-sm">Шинэчлэх</button>
          </div>

          <button onClick={() => setFlipped(v => !v)} className="group block w-full text-left [perspective:1200px]" aria-label="Flip custom card">
            <div className={`relative mx-auto h-[215px] w-[calc(100%+42px)] -translate-x-[21px] transition-transform duration-700 [transform-style:preserve-3d] ${flipped ? '[transform:rotateY(180deg)]' : ''}`}>
              <CustomCardFront />
              <CustomCardBack />
            </div>
          </button>
          <p className="mt-3 text-center text-[13px] font-medium text-[#64748b]">Карт дээр дарахад урд/ард тал нь зүүнээс баруун тийш эргэнэ</p>
        </section>

        <button className="mx-auto mt-6 block w-[275px] rounded-[18px] bg-white py-5 text-[20px] font-extrabold text-[#0878ff] shadow-[0_5px_15px_rgba(70,100,140,0.08)] animate-float-up" style={{ animationDelay: '0.12s' }}>
          Бүх бичиг баримтыг харах
        </button>

        <div className="mt-7 space-y-4 animate-float-up" style={{ animationDelay: '0.18s' }}>
          {listItems.map((item) => (
            <button key={item.label} className="flex h-[86px] w-full items-center gap-4 rounded-[18px] bg-white px-5 shadow-[0_4px_16px_rgba(61,93,122,0.07)]">
              <div className={`flex h-[52px] w-[52px] items-center justify-center rounded-[17px] ${item.bg}`}>
                <item.icon className={`h-7 w-7 ${item.color}`} />
              </div>
              <span className="flex-1 text-left text-[23px] font-bold tracking-[-0.4px] text-[#263244]">{item.label}</span>
              <ChevronRight className="h-8 w-8 text-[#677487]" />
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
    <div className="absolute inset-0 overflow-hidden rounded-[16px] bg-[#fff2dd] shadow-[0_8px_22px_rgba(69,87,112,0.18)] [backface-visibility:hidden]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_84%_15%,rgba(255,255,255,.9)_0,rgba(255,255,255,.9)_12%,transparent_13%),radial-gradient(circle_at_20%_95%,rgba(255,221,169,.55)_0,rgba(255,221,169,.55)_26%,transparent_27%)]" />
      <div className="absolute right-[-60px] top-[-40px] h-[190px] w-[190px] rounded-full border-[16px] border-white/55" />
      <div className="absolute left-0 top-0 h-full w-[72px] bg-white/70" />
      <div className="absolute left-3 top-7 h-[112px] w-[52px] rounded-[8px] bg-white shadow-inner">
        <div className="h-8 rounded-t-[8px] bg-gradient-to-r from-[#f44336] via-[#1f65d6] to-[#e83a52]" />
        <div className="mx-auto mt-3 h-12 w-8 rounded-full bg-[#d6e7ff]" />
      </div>
      <div className="relative z-10 px-[88px] py-6">
        <div className="flex items-center gap-2">
          <div className="h-7 w-12 rounded-sm bg-gradient-to-r from-[#f03232] via-[#1a66dc] to-[#e43a55]" />
          <div>
            <p className="text-[15px] font-black leading-none text-[#116aa4]">ТАНЫ CUSTOM CARD</p>
            <p className="mt-1 text-[10px] font-bold leading-none text-[#116aa4]/70">CUSTOM FRONT SIDE</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-[92px_1fr] gap-3">
          <div className="h-[104px] rounded-[10px] bg-gradient-to-b from-[#dbeafe] to-[#f8fafc] shadow-inner flex items-end justify-center overflow-hidden">
            <UserRound className="h-20 w-20 text-[#2563eb]/50" />
          </div>
          <div className="space-y-2 pt-1">
            <p className="text-[10px] font-bold text-[#34627e]">Овог / Family name</p>
            <p className="text-[16px] font-extrabold text-[#1c293b]">НЭР СОЛИХ</p>
            <p className="text-[10px] font-bold text-[#34627e]">Нэр / Given name</p>
            <p className="text-[16px] font-extrabold text-[#1c293b]">YOUR NAME</p>
            <div className="flex gap-3 text-[9px] font-semibold text-[#4d6478]"><span>2009/01/22</span><span>MP000000</span></div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-5 right-5 h-16 w-28 rounded-[8px] border border-[#c0d2e6] bg-white/40" />
      <Fingerprint className="absolute bottom-6 right-10 h-14 w-14 text-[#1d4ed8]/35" />
    </div>
  );
}

function CustomCardBack() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[16px] bg-[#f7ead4] shadow-[0_8px_22px_rgba(69,87,112,0.18)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
      <div className="absolute inset-x-0 top-7 h-12 bg-[#2f3b4d]" />
      <div className="absolute left-7 top-[92px] right-7 h-14 rounded-[6px] bg-white/75 shadow-inner" />
      <div className="absolute left-7 top-[165px] h-7 w-[78%] rounded bg-[#2f3b4d]/80" />
      <div className="absolute left-7 top-[198px] h-3 w-[55%] rounded bg-[#2f3b4d]/45" />
      <div className="absolute bottom-5 right-7 flex h-16 w-16 items-center justify-center rounded-[12px] border border-[#b7c5d8] bg-white/60">
        <FileDown className="h-9 w-9 text-[#0b73ef]/65" />
      </div>
      <div className="absolute bottom-8 left-7 text-[12px] font-bold text-[#39506a]">
        <p>BACK SIDE PLACEHOLDER</p>
        <p className="mt-1 text-[10px] text-[#64748b]">Лого, нэр, зураг дараа нь солино</p>
      </div>
      <ShieldCheck className="absolute right-7 top-[86px] h-12 w-12 text-[#0b73ef]/45" />
    </div>
  );
}
