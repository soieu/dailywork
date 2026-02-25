'use client';

import { useState } from 'react';
import { Check, ChevronDown, Trash2 } from 'lucide-react';
import { Task, PRIORITY_LABELS, PRIORITY_STYLES } from '../types';
import SubChecklist from './SubChecklist';

interface TaskItemProps {
  task: Task;
  onUpdate: (update: Partial<Task>) => void;
  onDelete: () => void;
}

export default function TaskItem({ task, onUpdate, onDelete }: TaskItemProps) {
  const [open, setOpen] = useState(false);

  const subDone = task.subItems.filter(i => i.done).length;
  const subTotal = task.subItems.length;

  return (
    <div className={`border border-zinc-200 rounded-xl overflow-hidden transition-opacity ${task.done ? 'opacity-50' : ''}`}>
      {/* Row */}
      <div
        className="flex items-center gap-2.5 px-3 py-2.5 cursor-pointer hover:bg-zinc-50 transition-colors select-none"
        onClick={() => setOpen(o => !o)}
      >
        {/* Checkbox */}
        <button
          onClick={e => { e.stopPropagation(); onUpdate({ done: !task.done }); }}
          className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors
            ${task.done ? 'bg-zinc-900 border-zinc-900' : 'border-zinc-300 hover:border-zinc-600'}`}
        >
          {task.done && <Check className="w-3 h-3 text-white" />}
        </button>

        {/* Name */}
        <span className={`flex-1 text-sm min-w-0 truncate ${task.done ? 'line-through text-zinc-400' : 'text-zinc-800'}`}>
          {task.text}
        </span>

        {/* Sub count */}
        {subTotal > 0 && (
          <span className="text-xs text-zinc-400 tabular-nums shrink-0">{subDone}/{subTotal}</span>
        )}

        {/* Tag badge */}
        <span className="text-[11px] px-2 py-0.5 bg-zinc-100 text-zinc-600 rounded-full whitespace-nowrap shrink-0">
          {task.tag}
        </span>

        {/* Priority badge */}
        <span className={`text-[11px] px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 ${PRIORITY_STYLES[task.priority]}`}>
          {PRIORITY_LABELS[task.priority]}
        </span>

        <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </div>

      {/* Accordion */}
      {open && (
        <div className="border-t border-zinc-100 px-4 py-3 bg-zinc-50 space-y-4">
          <div>
            <p className="text-[11px] text-zinc-400 mb-1.5">메모</p>
            <textarea
              value={task.memo}
              onChange={e => onUpdate({ memo: e.target.value })}
              onClick={e => e.stopPropagation()}
              placeholder="업무 메모를 입력하세요..."
              rows={3}
              className="w-full text-sm border border-zinc-200 rounded-lg px-3 py-2 focus:outline-none focus:border-zinc-400 placeholder:text-zinc-300 bg-white resize-none"
            />
          </div>

          <SubChecklist
            items={task.subItems}
            onUpdate={subItems => onUpdate({ subItems })}
          />

          <div className="flex justify-end pt-1 border-t border-zinc-200">
            <button
              onClick={e => { e.stopPropagation(); onDelete(); }}
              className="flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-700 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              업무 삭제
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
