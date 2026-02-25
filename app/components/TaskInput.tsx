'use client';

import { useState, useEffect, KeyboardEvent } from 'react';
import { Plus } from 'lucide-react';
import { Task, Priority, PRIORITY_LABELS, DEFAULT_TAGS } from '../types';

interface TaskInputProps {
  allTags: string[];
  onAdd: (task: Task) => void;
  selectedDate: string;
}

export default function TaskInput({ allTags, onAdd, selectedDate }: TaskInputProps) {
  const [text, setText] = useState('');
  const [tag, setTag] = useState(DEFAULT_TAGS[0]);
  const [priority, setPriority] = useState<Priority>('normal');

  useEffect(() => {
    if (!allTags.includes(tag)) setTag(allTags[0] ?? DEFAULT_TAGS[0]);
  }, [allTags]);

  const handleAdd = () => {
    if (!text.trim()) return;
    onAdd({
      id: `${selectedDate}-${Date.now()}`,
      text: text.trim(),
      tag,
      priority,
      done: false,
      memo: '',
      subItems: [],
    });
    setText('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className="bg-white border border-zinc-200 rounded-xl p-3 mb-2">
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="새 업무를 입력하세요... (Enter로 추가)"
        className="w-full text-sm focus:outline-none placeholder:text-zinc-300 text-zinc-900 mb-2.5"
      />
      <div className="flex items-center gap-2 flex-wrap">
        <select
          value={tag}
          onChange={e => setTag(e.target.value)}
          className="text-xs border border-zinc-200 rounded-lg px-2.5 py-1.5 bg-white text-zinc-600 focus:outline-none cursor-pointer hover:border-zinc-300"
        >
          {allTags.map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select
          value={priority}
          onChange={e => setPriority(e.target.value as Priority)}
          className="text-xs border border-zinc-200 rounded-lg px-2.5 py-1.5 bg-white text-zinc-600 focus:outline-none cursor-pointer hover:border-zinc-300"
        >
          {(Object.keys(PRIORITY_LABELS) as Priority[]).map(p => (
            <option key={p} value={p}>{PRIORITY_LABELS[p]}</option>
          ))}
        </select>

        <button
          onClick={handleAdd}
          disabled={!text.trim()}
          className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 text-white text-xs font-medium rounded-lg hover:bg-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          추가
        </button>
      </div>
    </div>
  );
}
