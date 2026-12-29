import type { Task } from '../types/task';
import { TaskCard } from './TaskCard';

interface Props {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
}

export function TaskList({ tasks, onToggle, onDelete, onRename }: Props) {
  if (tasks.length === 0) return <p className="empty">No tasks here. Add one above or change the filter.</p>;
  return (
    <ul>
      {tasks.map(task => (
        <TaskCard key={task.id} task={task}
          onToggle={() => onToggle(task.id)}
          onDelete={() => onDelete(task.id)}
          onRename={title => onRename(task.id, title)} />
      ))}
    </ul>
  );
}
