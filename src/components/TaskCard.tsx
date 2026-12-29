import { useState, type FormEvent } from 'react';
import type { Task } from '../types/task';

interface Props {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  onRename: (title: string) => void;
}

export function TaskCard({ task, onToggle, onDelete, onRename }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  const startEdit = () => { setDraft(task.title); setEditing(true); };
  const save = (e: FormEvent) => {
    e.preventDefault();
    if (draft.trim()) onRename(draft.trim());
    setEditing(false);
  };

  return (
    <li className={task.done ? 'card done' : 'card'}>
      <input type="checkbox" checked={task.done} onChange={onToggle}
        aria-label={`Mark ${task.title} done`} />
      {editing ? (
        <form onSubmit={save}>
          <input autoFocus value={draft} aria-label="Edit title"
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => e.key === 'Escape' && setEditing(false)} />
          <button type="submit">Save</button>
        </form>
      ) : (
        <>
          <span>{task.title}</span>
          <button type="button" onClick={startEdit}>Edit</button>
        </>
      )}
      <button type="button" onClick={onDelete}>Delete</button>
    </li>
  );
}
