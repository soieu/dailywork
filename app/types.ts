export type Priority = 'urgent' | 'high' | 'normal' | 'low';

export const PRIORITY_LABELS: Record<Priority, string> = {
  urgent: '긴급',
  high: '높음',
  normal: '보통',
  low: '낮음',
};

export const PRIORITY_STYLES: Record<Priority, string> = {
  urgent: 'bg-zinc-900 text-white',
  high: 'bg-zinc-600 text-white',
  normal: 'bg-zinc-200 text-zinc-600',
  low: 'bg-zinc-100 text-zinc-400',
};

export const DEFAULT_TAGS = ['개발', '학습', '기획', '회의', '기타'];

export interface SubCheckItem {
  id: string;
  text: string;
  done: boolean;
}

export interface Task {
  id: string;
  text: string;
  tag: string;
  priority: Priority;
  done: boolean;
  memo: string;
  subItems: SubCheckItem[];
}

export interface DayData {
  tasks: Task[];
  memo: string;
}

export type DayDataMap = Record<string, DayData>;
