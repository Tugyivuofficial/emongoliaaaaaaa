'use client';

import type React from 'react';
import { Bell, Menu, Search, Cloud, CalendarDays, Banknote, ChevronRight, Shield, FileText, Baby, Car, Briefcase } from 'lucide-react';
import BottomNav from './BottomNav';

type Tab = 'home' | 'services' | 'more';

interface HomeScreenProps {
  activeTab: Tab;
  onNavigate: (screen: 'home' | 'services' | 'more' | 'profile') => void;
}

const guideCards = [
  { label: 'Цэргийн\nалба', icon: Shield, bg: 'from-[#9fdcff] to-[#bfeaff]', deco: 'bg-[#3a98ff]' },
  { label: 'Бичиг\nбаримт', icon: FileText, bg: 'from-[#ffd2ad] to-[#ffe4c9]', deco: 'bg-[#ff9a2a]' },
  { label: 'Хүүхэд', icon: Baby, bg: 'from-[#fff7b9] to-[#fff1d1]', deco: 'bg-[#ff6e8c]' },
  { label: 'Тээвэр', icon: Car, bg: 'from-[#d9efff] to-[#e8f6ff]', deco: 'bg-[#3ab4ff]' },
];

export default function HomeScreen({ activeTab, onNavigate }: HomeScreenProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f5faff] pb-[110px] text-[#1c293b]">
      <div className="absolute inset-x-0 top-0 h-[390px] bg-gradient-to-b from-[#e6f7ff] via-[#f2faff] to-white" />
      <div className="absolute left-[-70px] top-[175px] h-[130px] w-[260px] rounded-t-full border-[14px] border-[#dceeff]/80" />
      <div className="absolute left-[92px] top-[220px] h-[98px] w-[235px] rounded-t-full border-[13px] border-[#e4f1ff]/90" />
      <div className="absolute right-[-95px] top-[205px] h-[130px] w-[260px] rounded-t-full border-[14px] border-[#dceeff]/80" />
      <div className="absolute left-[28px] top-[150px] h-10 w-16 rounded-full bg-white/80 blur-[1px]" />
      <div className="absolute left-[42px] top-[138px] h-9 w-10 rounded-full bg-white/80 blur-[1px]" />
      <div className="absolute right-[50px] top-[162px] h-11 w-20 rounded-full bg-white/80 blur-[1px]" />

      <div className="relative px-6 pt-[58px]">
        <header className="flex items-center justify-between">
          <div className="flex items-end gap-2">
            <div className="flex h-[43px] w-[43px] items-center justify-center rounded-[12px] border-[3px] border-[#12325c] bg-white">
              <span className="text-[28px] font-extrabold leading-none text-[#ff3360]">e</span>
            </div>
            <div className="leading-none">
              <p className="text-[30px] font-extrabold tracking-[-1px] text-[#0878e8]">mongolia</p>
              <p className="mt-[-3px] text-right text-[7px] font-bold text-[#215a9a]">Цахим үйлчилгээ</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-[#0779ed]">
            <Bell className="h-9 w-9 stroke-[2.4]" />
            <Menu className="h-10 w-10 stroke-[2.8]" />
          </div>
        </header>

        <section className="pt-[88px] text-center animate-float-up">
          <h1 className="text-[30px] font-extrabold leading-[1.25] tracking-[-0.6px] text-[#1e293b]">
            Төрийн үйлчилгээ, мэдээллийг<br />нэг дороос
          </h1>

          <div className="mx-auto mt-7 flex h-[72px] items-center gap-4 rounded-full border-[3px] border-[#0784ff] bg-white px-7 shadow-[0_7px_20px_rgba(32,110,207,0.08)] ring-1 ring-[#b654ff]/30">
            <Search className="h-8 w-8 text-[#0878ff]" />
            <span className="text-[27px] font-medium text-[#2a3446]">Үйлчилгээ хайх</span>
          </div>
        </section>

        <section className="mt-[68px] flex gap-3 overflow-x-auto pb-1 scrollbar-hide animate-float-up" style={{ animationDelay: '0.05s' }}>
          <InfoPill icon={<Cloud className="h-5 w-5 text-[#b7c2cf]" />} text="Шөнө 10° C" />
          <InfoPill icon={<CalendarDays className="h-5 w-5 text-[#428cff]" />} text="Цагалбар" />
          <InfoPill icon={<Banknote className="h-5 w-5 text-[#30b66a]" />} text="3,576.2₮" />
        </section>

        <section className="mt-7 animate-float-up" style={{ animationDelay: '0.12s' }}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[26px] font-extrabold text-[#1e293b]">Хөтөч</h2>
            <button className="flex items-center text-[22px] font-bold text-[#0779ed]">Бүгд <ChevronRight className="h-6 w-6" /></button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {guideCards.map((card) => (
              <button key={card.label} className={`relative h-[176px] w-[138px] flex-shrink-0 overflow-hidden rounded-[16px] bg-gradient-to-br ${card.bg} p-4 text-left shadow-sm`}>
                <p className="whitespace-pre-line text-[25px] font-semibold leading-[1.15] tracking-[-0.3px] text-[#1d2939]">{card.label}</p>
                <div className={`absolute bottom-6 right-6 flex h-[50px] w-[50px] items-center justify-center rounded-[14px] ${card.deco}/90 shadow-lg`}>
                  <card.icon className="h-8 w-8 text-white" />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-6 animate-float-up" style={{ animationDelay: '0.18s' }}>
          <div className="relative h-[170px] overflow-hidden rounded-[23px] bg-gradient-to-br from-[#eaf6ff] to-[#cfeaff] shadow-[0_6px_20px_rgba(30,100,180,0.11)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,white_0,white_16%,transparent_17%),radial-gradient(circle_at_18%_86%,#d3ecff_0,#d3ecff_22%,transparent_23%)]" />
            <div className="absolute left-5 top-7">
              <p className="text-[30px] font-black leading-[0.95] text-[#0877eb]">ЭРСДЭЛ</p>
              <p className="text-[30px] font-black leading-[0.95] text-[#101828]">МЭДЭГДЭХ</p>
            </div>
            <div className="absolute bottom-[-22px] right-[-8px] h-[150px] w-[170px] rotate-[-10deg] rounded-[30px] border-[10px] border-[#0b76ff] bg-white shadow-lg" />
            <div className="absolute bottom-12 right-20 flex h-[55px] w-[55px] items-center justify-center rounded-full bg-[#ff2f2f] text-3xl font-black text-white shadow-xl">!</div>
            <div className="absolute bottom-4 right-7 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#ff2f2f] text-2xl font-black text-white shadow-xl">!</div>
            <div className="absolute right-0 top-[-4px] h-[88px] w-[88px] rounded-full bg-white/90 shadow-md" />
          </div>
        </section>

        <section className="mt-7 animate-float-up" style={{ animationDelay: '0.24s' }}>
          <h2 className="mb-4 text-[24px] font-extrabold">Үйлчилгээнүүд</h2>
          <div className="grid grid-cols-3 gap-3">
            {['Иргэн', 'Бичиг', 'Төлбөр'].map((label, idx) => (
              <div key={label} className="rounded-[16px] bg-white p-4 text-center shadow-[0_2px_12px_rgba(45,89,134,0.06)]">
                <Briefcase className="mx-auto mb-2 h-7 w-7 text-[#6b7b94]" />
                <span className="text-[13px] font-semibold text-[#42526b]">{label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <BottomNav active={activeTab} onNavigate={onNavigate} />
    </div>
  );
}

function InfoPill({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex h-[58px] min-w-max items-center gap-2 rounded-[22px] border border-[#e2e8f0] bg-white px-6 shadow-[0_3px_14px_rgba(60,85,110,0.06)]">
      {icon}
      <span className="text-[20px] font-bold text-[#516070]">{text}</span>
    </div>
  );
}
