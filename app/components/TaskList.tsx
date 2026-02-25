'use client';

import { Task } from '../types';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onUpdateTask: (id: string, update: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
}

export default function TaskList({ tasks, onUpdateTask, onDeleteTask }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-sm text-zinc-300">등록된 업무가 없습니다</p>
        <p className="text-xs text-zinc-200 mt-1">위 입력창에서 업무를 추가해보세요</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={update => onUpdateTask(task.id, update)}
          onDelete={() => onDeleteTask(task.id)}
        />
      ))}
    </div>
  );
}
