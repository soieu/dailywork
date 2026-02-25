'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DayDataMap } from '../types';

interface CalendarProps {
  selectedDate: string;
  onSelectDate: (date: string) => void;
  dayData: DayDataMap;
}

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

function pad(n: number) {
  return String(n).padStart(2, '0');
}

function toStr(y: number, m: number, d: number) {
  return `${y}-${pad(m + 1)}-${pad(d)}`;
}

export default function Calendar({ selectedDate, onSelectDate, dayData }: CalendarProps) {
  const today = new Date();
  const todayStr = toStr(today.getFullYear(), today.getMonth(), today.getDate());

  const sel = selectedDate.split('-');
  const [viewYear, setViewYear] = useState(parseInt(sel[0]));
  const [viewMonth, setViewMonth] = useState(parseInt(sel[1]) - 1);

  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array(firstDayOfWeek).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
    else setViewMonth(m => m + 1);
  };

  return (
    <div className="bg-white border border-zinc-200 rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-zinc-100 transition-colors">
          <ChevronLeft className="w-4 h-4 text-zinc-500" />
        </button>
        <span className="text-sm font-semibold text-zinc-900">
          {viewYear}년 {viewMonth + 1}월
        </span>
        <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-zinc-100 transition-colors">
          <ChevronRight className="w-4 h-4 text-zinc-500" />
        </button>
      </div>

      <div className="grid grid-cols-7 mb-1">
        {WEEKDAYS.map(d => (
          <div key={d} className="text-center text-[11px] font-medium py-1 text-zinc-400">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, i) => {
          if (!day) return <div key={`e-${i}`} />;
          const ds = toStr(viewYear, viewMonth, day);
          const isSelected = ds === selectedDate;
          const isToday = ds === todayStr;
          const hasTasks = (dayData[ds]?.tasks ?? []).length > 0;

          return (
            <button
              key={ds}
              onClick={() => onSelectDate(ds)}
              className={`
                relative flex flex-col items-center py-1 rounded-lg text-sm transition-colors
                ${isSelected ? 'bg-zinc-900 text-white' : 'hover:bg-zinc-50 text-zinc-700'}
              `}
            >
              <span className={isToday && !isSelected ? 'font-bold underline underline-offset-2' : ''}>{day}</span>
              {hasTasks && (
                <span className={`mt-0.5 w-1 h-1 rounded-full ${isSelected ? 'bg-zinc-500' : 'bg-zinc-300'}`} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
