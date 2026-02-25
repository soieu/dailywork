'use client';

import { useState, KeyboardEvent } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { SubCheckItem } from '../types';

interface SubChecklistProps {
  items: SubCheckItem[];
  onUpdate: (items: SubCheckItem[]) => void;
}

export default function SubChecklist({ items, onUpdate }: SubChecklistProps) {
  const [input, setInput] = useState('');

  const toggle = (id: string) =>
    onUpdate(items.map(i => i.id === id ? { ...i, done: !i.done } : i));

  const remove = (id: string) =>
    onUpdate(items.filter(i => i.id !== id));

  const add = () => {
    if (!input.trim()) return;
    onUpdate([...items, { id: `sub-${Date.now()}`, text: input.trim(), done: false }]);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') add();
  };

  const doneCount = items.filter(i => i.done).length;

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-medium text-zinc-500">하위 체크리스트</span>
        {items.length > 0 && (
          <span className="text-xs text-zinc-400 tabular-nums">{doneCount} / {items.length}</span>
        )}
      </div>

      {items.length > 0 && (
        <div className="space-y-1.5 mb-2">
          {items.map(item => (
            <div key={item.id} className="flex items-center gap-2 group">
              <button
                onClick={() => toggle(item.id)}
                className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 transition-colors
                  ${item.done ? 'bg-zinc-700 border-zinc-700' : 'border-zinc-300 hover:border-zinc-500'}`}
              >
                {item.done && <Check className="w-2 h-2 text-white" />}
              </button>
              <span className={`flex-1 text-xs ${item.done ? 'line-through text-zinc-400' : 'text-zinc-700'}`}>
                {item.text}
              </span>
              <button
                onClick={() => remove(item.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-zinc-200"
              >
                <X className="w-3 h-3 text-zinc-400" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="하위 항목 추가..."
          className="flex-1 text-xs border border-zinc-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-zinc-400 placeholder:text-zinc-300 bg-white"
        />
        <button
          onClick={add}
          disabled={!input.trim()}
          className="p-1.5 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors disabled:opacity-30"
        >
          <Plus className="w-3 h-3 text-zinc-600" />
        </button>
      </div>
    </div>
  );
}
