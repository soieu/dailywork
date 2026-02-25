'use client';

import { BookOpen, Settings } from 'lucide-react';

interface MobileNavProps {
  onSettingsOpen: () => void;
}

export default function MobileNav({ onSettingsOpen }: MobileNavProps) {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-zinc-200 flex z-40">
      <button className="flex-1 flex flex-col items-center gap-1 py-2.5 text-zinc-900">
        <BookOpen className="w-5 h-5" />
        <span className="text-[10px] font-medium">업무일지</span>
      </button>
      <button
        onClick={onSettingsOpen}
        className="flex-1 flex flex-col items-center gap-1 py-2.5 text-zinc-400"
      >
        <Settings className="w-5 h-5" />
        <span className="text-[10px]">설정</span>
      </button>
    </nav>
  );
}
