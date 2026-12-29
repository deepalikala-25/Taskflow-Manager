import { AddTaskForm } from '../../components/AddTaskForm';
import { Header } from '../../components/Header';
import { TaskList } from '../../components/TaskList';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import type { Filter, Task } from '../../types/task';

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'done', label: 'Done' },
];

export function TaskBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [filter, setFilter] = useLocalStorage<Filter>('filter', 'all');

  const add = (title: string) =>
    setTasks(prev => [...prev, { id: crypto.randomUUID(), title, done: false }]);
  const toggle = (id: string) =>
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id: string) =>
    setTasks(prev => prev.filter(t => t.id !== id));
  const rename = (id: string, title: string) =>
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, title } : t)));

  // derived values: computed during render, no extra state
  const openCount = tasks.filter(t => !t.done).length;
  const visible = tasks.filter(t =>
    filter === 'all' ? true : filter === 'done' ? t.done : !t.done);

  return (
    <main>
      <Header openCount={openCount} />
      <AddTaskForm onAdd={add} />
      <nav aria-label="Filter tasks">
        {filters.map(f => (
          <button key={f.value} type="button" aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}>{f.label}</button>
        ))}
      </nav>
      <TaskList tasks={visible} onToggle={toggle} onDelete={remove} onRename={rename} />
    </main>
  );
}
