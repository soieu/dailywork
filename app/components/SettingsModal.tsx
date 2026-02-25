'use client';

import { useState, KeyboardEvent } from 'react';
import { X, Plus, Tag } from 'lucide-react';

interface SettingsModalProps {
  tags: string[];
  onAddTag: (tag: string) => void;
  onDeleteTag: (tag: string) => void;
  onClose: () => void;
}

export default function SettingsModal({ tags, onAddTag, onDeleteTag, onClose }: SettingsModalProps) {
  const [newTag, setNewTag] = useState('');

  const handleAdd = () => {
    const trimmed = newTag.trim();
    if (!trimmed || tags.includes(trimmed)) return;
    onAddTag(trimmed);
    setNewTag('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-sm shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
          <h2 className="text-sm font-semibold text-zinc-900">설정</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-zinc-100 transition-colors">
            <X className="w-4 h-4 text-zinc-500" />
          </button>
        </div>

        <div className="px-5 py-5">
          <div className="flex items-center gap-2 mb-4">
            <Tag className="w-4 h-4 text-zinc-500" />
            <span className="text-sm font-medium text-zinc-700">구분 태그 관리</span>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {tags.map(tag => (
              <span key={tag} className="flex items-center gap-1 text-xs px-2.5 py-1 bg-zinc-100 text-zinc-700 rounded-full">
                {tag}
                <button
                  onClick={() => onDeleteTag(tag)}
                  disabled={tags.length <= 1}
                  className="hover:text-zinc-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          <p className="text-xs text-zinc-400 mb-2">새 태그 추가</p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newTag}
              onChange={e => setNewTag(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="태그 이름 입력..."
              className="flex-1 text-sm border border-zinc-200 rounded-lg px-3 py-2 focus:outline-none focus:border-zinc-400 placeholder:text-zinc-300"
            />
            <button
              onClick={handleAdd}
              disabled={!newTag.trim() || tags.includes(newTag.trim())}
              className="flex items-center gap-1 px-3 py-2 bg-zinc-900 text-white text-xs rounded-lg hover:bg-zinc-700 disabled:opacity-30 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              추가
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
