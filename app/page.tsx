'use client';

import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import MobileNav from './components/MobileNav';
import Calendar from './components/Calendar';
import DaySummary from './components/DaySummary';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import SettingsModal from './components/SettingsModal';
import { DayDataMap, Task, DEFAULT_TAGS } from './types';

function getTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function Home() {
  const [selectedDate, setSelectedDate] = useState(getTodayStr);
  const [dayData, setDayData] = useState<DayDataMap>({});
  const [tags, setTags] = useState<string[]>(DEFAULT_TAGS);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const d = localStorage.getItem('wl_dayData');
      const t = localStorage.getItem('wl_tags');
      if (d) setDayData(JSON.parse(d));
      if (t) setTags(JSON.parse(t));
    } catch {}
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) localStorage.setItem('wl_dayData', JSON.stringify(dayData));
  }, [dayData, mounted]);

  useEffect(() => {
    if (mounted) localStorage.setItem('wl_tags', JSON.stringify(tags));
  }, [tags, mounted]);

  const currentDay = dayData[selectedDate] ?? { tasks: [], memo: '' };

  const updateDay = (update: Partial<typeof currentDay>) =>
    setDayData(prev => ({ ...prev, [selectedDate]: { ...currentDay, ...update } }));

  const addTask = (task: Task) =>
    updateDay({ tasks: [...currentDay.tasks, task] });

  const updateTask = (id: string, update: Partial<Task>) =>
    updateDay({ tasks: currentDay.tasks.map(t => t.id === id ? { ...t, ...update } : t) });

  const deleteTask = (id: string) =>
    updateDay({ tasks: currentDay.tasks.filter(t => t.id !== id) });

  return (
    <div className="flex h-screen bg-zinc-50 overflow-hidden">
      <Sidebar onSettingsOpen={() => setSettingsOpen(true)} />

      <main className="flex-1 overflow-y-auto">
        <div className="px-4 md:px-6 py-6 pb-20 md:pb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-4">
            <Calendar
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              dayData={dayData}
            />
            <DaySummary
              selectedDate={selectedDate}
              tasks={currentDay.tasks}
              memo={currentDay.memo}
              onMemoChange={memo => updateDay({ memo })}
            />
          </div>

          <div>
            <TaskInput
              allTags={tags}
              onAdd={addTask}
              selectedDate={selectedDate}
            />
            <TaskList
              tasks={currentDay.tasks}
              onUpdateTask={updateTask}
              onDeleteTask={deleteTask}
            />
          </div>
        </div>
      </main>

      <MobileNav onSettingsOpen={() => setSettingsOpen(true)} />

      {settingsOpen && (
        <SettingsModal
          tags={tags}
          onAddTag={tag => setTags(p => [...p, tag])}
          onDeleteTag={tag => setTags(p => p.filter(t => t !== tag))}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </div>
  );
}
