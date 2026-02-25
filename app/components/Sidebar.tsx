'use client';

import { BookOpen, Settings } from 'lucide-react';

interface SidebarProps {
  onSettingsOpen: () => void;
}

export default function Sidebar({ onSettingsOpen }: SidebarProps) {
  return (
    <aside className="hidden md:flex flex-col w-56 bg-zinc-950 shrink-0 h-screen sticky top-0">
      <div className="px-5 pt-7 pb-5">
        <h1 className="text-white text-base font-bold tracking-tight">업무일지</h1>
        <p className="text-zinc-500 text-xs mt-0.5">Daily Work Log</p>
      </div>

      <div className="h-px bg-zinc-800 mx-4" />

      <nav className="flex-1 px-3 pt-3">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-zinc-800 text-white text-sm font-medium">
          <BookOpen className="w-4 h-4 text-zinc-300" />
          업무일지
        </button>
      </nav>

      <div className="h-px bg-zinc-800 mx-4" />
      <div className="px-3 py-3">
        <button
          onClick={onSettingsOpen}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 text-sm transition-colors"
        >
          <Settings className="w-4 h-4" />
          설정
        </button>
      </div>
    </aside>
  );
}
