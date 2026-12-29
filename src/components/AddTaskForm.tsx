import { useState, type FormEvent } from 'react';

interface Props { onAdd: (title: string) => void }

export function AddTaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim());
    setTitle('');
  };
  return (
    <form onSubmit={submit}>
      <input value={title} onChange={e => setTitle(e.target.value)}
        placeholder="New task" aria-label="New task" />
      <button type="submit">Add</button>
    </form>
  );
}
