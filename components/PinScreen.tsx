'use client';

import { useState, useCallback } from 'react';
import { Delete } from 'lucide-react';

interface PinScreenProps {
  onSuccess: () => void;
}

const letters: Record<string, string> = {
  '2': 'A B C', '3': 'D E F', '4': 'G H I', '5': 'J K L', '6': 'M N O', '7': 'P Q R S', '8': 'T U V', '9': 'W X Y Z',
};

export default function PinScreen({ onSuccess }: PinScreenProps) {
  const [pin, setPin] = useState<string[]>(['', '', '', '']);
  const [popIndex, setPopIndex] = useState<number | null>(null);

  const handleNumber = useCallback((num: string) => {
    const emptyIdx = pin.findIndex(d => d === '');
    if (emptyIdx === -1) return;
    const next = [...pin];
    next[emptyIdx] = num;
    setPin(next);
    setPopIndex(emptyIdx);
    setTimeout(() => setPopIndex(null), 180);
    if (emptyIdx === 3) setTimeout(onSuccess, 260);
  }, [pin, onSuccess]);

  const handleDelete = useCallback(() => {
    const idx = pin.reduce((acc, d, i) => (d ? i : acc), -1);
    if (idx < 0) return;
    const next = [...pin];
    next[idx] = '';
    setPin(next);
  }, [pin]);

  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-b from-[#ecf8ff] via-[#f4f8fc] to-[#e6edf6] text-[#1f2937]">
      <div className="px-9 pt-[166px]">
        <h1 className="text-center text-[25px] font-extrabold leading-[1.28] tracking-[-0.4px] text-[#202b3c] animate-fade-in">
          Та пин кодоо оруулан системд<br />нэвтэрнэ үү
        </h1>

        <div className="mt-12 flex justify-center gap-4">
          {pin.map((d, i) => (
            <div key={i} className={`h-[62px] w-[62px] rounded-[17px] border-[2.5px] transition-all ${d ? 'border-[#197cff] bg-[#eef7ff]' : i === pin.findIndex(x => x === '') ? 'border-[#197cff] bg-white/55' : 'border-[#d8e2ed] bg-[#e7edf5]'} ${popIndex === i ? 'animate-pin-pop' : ''} shadow-[0_3px_10px_rgba(80,110,140,0.10)]`}>
              <div className="flex h-full items-center justify-center text-[22px] font-black text-[#197cff]">{d ? '•' : ''}</div>
            </div>
          ))}
        </div>

        <div className="mt-[84px] space-y-9 text-[23px] font-bold text-[#263044]">
          <button>Пин кодоо мартсан?</button>
          <button className="block">Өөр хэрэглэгчээр нэвтрэх</button>
        </div>

        <button className="mt-[78px] h-[58px] w-full rounded-[9px] bg-gradient-to-r from-[#d91e26] to-[#ff7177] text-[26px] font-extrabold text-white shadow-[0_7px_14px_rgba(230,40,50,0.22)]">
          SOS
        </button>
      </div>

      <div className="fixed bottom-0 left-1/2 w-full max-w-[430px] -translate-x-1/2 bg-[#cfd4dc] px-2 pb-8 pt-2">
        <div className="grid grid-cols-3 gap-2">
          {['1','2','3','4','5','6','7','8','9'].map(n => <Key key={n} n={n} onClick={() => handleNumber(n)} />)}
          <div />
          <Key n="0" onClick={() => handleNumber('0')} />
          <button onClick={handleDelete} className="flex h-[76px] items-center justify-center rounded-[7px] text-black active:scale-[0.98]"><Delete className="h-9 w-9 stroke-[2.5]" /></button>
        </div>
        <div className="mx-auto mt-9 h-[5px] w-[138px] rounded-full bg-black/70" />
      </div>
    </div>
  );
}

function Key({ n, onClick }: { n: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="h-[76px] rounded-[7px] bg-white text-center text-black shadow-[0_1px_2px_rgba(0,0,0,0.25)] active:scale-[0.98]">
      <div className="text-[43px] font-semibold leading-[42px]">{n}</div>
      {letters[n] && <div className="mt-1 text-[16px] font-black tracking-[4px]">{letters[n]}</div>}
    </button>
  );
}
