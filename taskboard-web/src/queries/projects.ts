import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createProject, getProject, getProjects } from '../api/projects';
import { projectKeys } from './keys';

export function useProjects() {
  return useQuery({
    queryKey: projectKeys.list(),
    queryFn: ({ signal }) => getProjects(signal),
  });
}

export function useProject(projectId: string) {
  return useQuery({
    queryKey: projectKeys.detail(projectId),
    queryFn: ({ signal }) => getProject(projectId, signal),
  });
}

export function useCreateProject() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (name: string) => createProject(name),
        onSuccess: project => {
            queryClient.setQueryData(projectKeys.detail(project.id), project);
            return queryClient.invalidateQueries({ queryKey: projectKeys.list() });
        },
    });
}