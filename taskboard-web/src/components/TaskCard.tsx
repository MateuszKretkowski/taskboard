import { StatusBadge } from "./StatusBadge";
import type { TaskResponse } from "../api/types"
import { formatDateTime } from "../format";
import { TaskActions } from "./TaskActions";
import type { TaskAction } from "../domain/taskActions";

type TaskCardProps = {
    task: TaskResponse,
    busy: boolean,
    onAction: (taskId: string, action: TaskAction) => void
}

export function TaskCard({ task, busy, onAction }: TaskCardProps) {
    return (
        <li className="grid gap-2 rounded-lg border border-neutral-200 bg-white px-5 py-4">
            <div className="flex items-center justify-between gap-3">
                <span className="font-semibold">
                    {task.title}
                </span>
                <StatusBadge status={task.status} />
            </div>
            <div className="flex items-center justify-between gap-3">
                <small>
                    Created: {formatDateTime(task.createdAt)}
                    {task.completedAt !== null && <> · Completed: {formatDateTime(task.completedAt)}</>}
                </small>
                <TaskActions status={task.status} disabled={busy} onAction={(action) => (onAction(task.id, action))} />
            </div>
        </li>
    );
}