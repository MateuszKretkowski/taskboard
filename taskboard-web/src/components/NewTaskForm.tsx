import { useState, type SubmitEvent } from "react";

type NewTaskFormProps = {
    onCreate: (value: string) => void
}

export function NewTaskForm({ onCreate }: NewTaskFormProps) {
    const maxTitleLength: number = 200;
    const [title, setTitle] = useState("");

    const trimmed = title.trim();
    const error =
    trimmed.length > maxTitleLength ? `Title can be at most ${maxTitleLength} characters.` : null;
    const canSubmit = trimmed.length > 0 && error === null;

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!canSubmit) {
            return;
        }
        onCreate(trimmed);
        setTitle('');
    }

    return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-wrap items-end gap-2.5">
        <label className="flex-1">
          New task
          <input value={title} onChange={event => setTitle(event.target.value)} placeholder="e.g. Buy milk" />
        </label>
        <button type="submit" className="border-neutral-800 bg-neutral-800 text-white enabled:hover:border-neutral-700 enabled:hover:bg-neutral-700" disabled={!canSubmit}>
          Add
        </button>
      </div>
      {error !== null && <span className="text-sm text-red-700">{error}</span>}
    </form>
    );
}