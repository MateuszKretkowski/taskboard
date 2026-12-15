import { readMessage } from '../api/client';
import { ErrorMessage } from '../components/ErrorMessage';
import { Pager } from '../components/Pager';
import { StatusFilter } from '../components/StatusFilter';
import { TaskList } from '../components/TaskList';
import { TextForm } from '../components/TextForm';
import { useTaskListParams } from '../hooks/useTaskListParams';
import { useCreateTask, useTaskAction, useTasks } from '../queries/tasks';

const pageSize = 5;

type ProjectTasksPanelProps = {
  projectId: string;
  title: string;
};

export function ProjectTasksPanel({ projectId, title }: ProjectTasksPanelProps) {
  const { filter, page, setFilter, setPage } = useTaskListParams();
  const status = filter === 'All' ? undefined : filter;

  const tasks = useTasks(projectId, { status, page, pageSize });
  const createTask = useCreateTask(projectId);
  const taskAction = useTaskAction(projectId);

  const busyTaskId = taskAction.isPending ? taskAction.variables.taskId : null;

  async function handleCreate(taskTitle: string) {
    await createTask.mutateAsync(taskTitle);
  }

  return (
    <section className="mb-6 grid gap-5 rounded-xl border border-neutral-200 bg-white p-8 shadow-sm">
      <h2>{title}</h2>
      <TextForm
        label="New task"
        placeHolder="e.g. Buy milk"
        maxLength={200}
        submitLabel="Add"
        serverField="Title"
        onSubmit={handleCreate}
      />
      <StatusFilter value={filter} onChange={setFilter} />
      <ErrorMessage message={taskAction.isError ? readMessage(taskAction.error) : null} />
      {tasks.isPlaceholderData && <p className="text-neutral-500">Refreshing…</p>}

      {tasks.isPending && <p className="text-neutral-500">Loading tasks…</p>}
      {tasks.isError && <ErrorMessage message={readMessage(tasks.error)} />}
      {tasks.isSuccess && (
        <>
          <TaskList
            tasks={tasks.data.items}
            busyTaskId={busyTaskId}
            onAction={(taskId, action) => taskAction.mutate({ taskId, action })}
            emptyText="No tasks yet."
          />
          <Pager page={tasks.data.page} totalPages={tasks.data.totalPages} onChange={setPage} />
        </>
      )}
    </section>
  );
}