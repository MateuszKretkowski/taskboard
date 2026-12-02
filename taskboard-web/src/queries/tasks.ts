// Plik: src/queries/tasks.ts
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { applyTaskAction, createTask, searchTasks, type TaskQuery } from '../api/tasks';
import type { PagedResponse, TaskResponse } from '../api/types';
import { predictTaskAfter, type TaskAction } from '../domain/taskActions';
import { projectKeys, taskKeys } from './keys';

type TaskPage = PagedResponse<TaskResponse>;

export function useTasks(projectId: string, query: TaskQuery) {
  return useQuery({
    queryKey: taskKeys.search(projectId, query),
    queryFn: ({ signal }) => searchTasks(projectId, query, signal),
    placeholderData: keepPreviousData,
  });
}

export function useCreateTask(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (title: string) => createTask(projectId, title),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: taskKeys.ofProject(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.list() }),
      ]),
  });
}

type TaskActionVariables = {
  taskId: string;
  action: TaskAction;
};

export function useTaskAction(projectId: string) {
  const queryClient = useQueryClient();
  const tasksKey = taskKeys.ofProject(projectId);

  return useMutation({
    mutationFn: ({ taskId, action }: TaskActionVariables) => applyTaskAction(taskId, action),

    onMutate: async ({ taskId, action }) => {
      await queryClient.cancelQueries({ queryKey: tasksKey });
      const snapshot = queryClient.getQueriesData<TaskPage>({ queryKey: tasksKey });
      queryClient.setQueriesData<TaskPage>({ queryKey: tasksKey }, page => {
        if (page === undefined) {
          return page;
        }
        const items = page.items.map(task => (task.id === taskId ? predictTaskAfter(task, action) : task));
        return { ...page, items };
      });

      return { snapshot };
    },

    onError: (_error, _variables, onMutateResult) => {
      onMutateResult?.snapshot.forEach(([key, data]) => queryClient.setQueryData(key, data));
    },

    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: tasksKey }),
        queryClient.invalidateQueries({ queryKey: projectKeys.list() }),
      ]),
  });
}