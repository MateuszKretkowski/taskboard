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
    <section className="mb-4 rounded-xl border border-gray-200 bg-white px-5 py-4">
      <h2>{title}</h2>
      <TextForm
        label="Nowe zadanie"
        placeHolder="np. Kupić mleko"
        maxLength={200}
        submitLabel="Dodaj"
        serverField="Title"
        onSubmit={handleCreate}
      />
      <StatusFilter value={filter} onChange={setFilter} />
      <ErrorMessage message={taskAction.isError ? readMessage(taskAction.error) : null} />
      {tasks.isPlaceholderData && <p className="text-gray-500">Odświeżam…</p>}

      {tasks.isPending && <p className="text-gray-500">Ładowanie zadań…</p>}
      {tasks.isError && <ErrorMessage message={readMessage(tasks.error)} />}
      {tasks.isSuccess && (
        <>
          <TaskList
            tasks={tasks.data.items}
            busyTaskId={busyTaskId}
            onAction={(taskId, action) => taskAction.mutate({ taskId, action })}
            emptyText="Brak zadań."
          />
          <Pager page={tasks.data.page} totalPages={tasks.data.totalPages} onChange={setPage} />
        </>
      )}
    </section>
  );
}