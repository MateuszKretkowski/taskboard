import type { TaskQuery } from "../api/tasks";

export const projectKeys = {
    all: ['projects'] as const,
    list: () => [...projectKeys.all, 'list'] as const,
    detail: (projectId: string) => [...projectKeys.all, 'detail', projectId] as const,
};

export const taskKeys = {
    all: ['tasks'] as const,
    ofProject: (projectId: string) => [...taskKeys.all, 'project', projectId] as const,
    search: (projectId: string, query: TaskQuery) => [...taskKeys.ofProject(projectId), query] as const,
};