'use client';

import { Task } from '../types';

interface DaySummaryProps {
  selectedDate: string;
  tasks: Task[];
  memo: string;
  onMemoChange: (memo: string) => void;
}

const WEEKDAYS = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

function formatDate(ds: string) {
  const [y, m, d] = ds.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return `${y}년 ${m}월 ${d}일 ${WEEKDAYS[date.getDay()]}`;
}

export default function DaySummary({ selectedDate, tasks, memo, onMemoChange }: DaySummaryProps) {
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="bg-white border border-zinc-200 rounded-xl p-4 flex gap-4">
      {/* 왼쪽: 날짜 + 완료율 */}
      <div className="flex flex-col gap-3 shrink-0 w-36">
        <div>
          <p className="text-[11px] text-zinc-400 mb-0.5">날짜</p>
          <p className="text-xs font-semibold text-zinc-900 leading-snug">{formatDate(selectedDate)}</p>
        </div>

        <div>
          <p className="text-[11px] text-zinc-400 mb-1.5">완료율</p>
          <div className="flex items-baseline gap-1.5 mb-2">
            <span className="text-3xl font-bold text-zinc-900 leading-none">{pct}%</span>
          </div>
          <p className="text-xs text-zinc-400 mb-2">{done} / {total} 완료</p>
          <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-zinc-900 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 구분선 */}
      <div className="w-px bg-zinc-100 self-stretch" />

      {/* 오른쪽: 하루 총평 */}
      <div className="flex-1 flex flex-col">
        <p className="text-[11px] text-zinc-400 mb-2">하루 총평</p>
        <textarea
          value={memo}
          onChange={e => onMemoChange(e.target.value)}
          placeholder="오늘 하루를 자유롭게 기록해보세요..."
          className="flex-1 text-sm border border-zinc-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-zinc-400 placeholder:text-zinc-300 bg-zinc-50 resize-none leading-relaxed"
        />
      </div>
    </div>
  );
}
