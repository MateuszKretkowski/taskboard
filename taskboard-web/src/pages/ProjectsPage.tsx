import { ErrorMessage } from "../components/ErrorMessage";
import { ProjectList } from "../components/ProjectList";
import { TextForm } from "../components/TextForm";
import { Panel } from "../components/Panel";
import { readMessage } from "../api/client";
import { useNavigate } from "react-router";
import { useCreateProject, useProjects } from "../queries/projects";

export function ProjectsPage() {
    const projects = useProjects();
    const createProject = useCreateProject();
    const navigate = useNavigate();

    async function handleCreate(name: string) {
        const project = await createProject.mutateAsync(name);
        navigate(`/projects/${project.id}`);
    }

    return (
    <>
      <Panel title="Projects">
        <TextForm
          label="New project"
          placeHolder="e.g. Home"
          maxLength={100}
          submitLabel="Create"
          serverField="Name"
          onSubmit={handleCreate}
        />
        {projects.isPending && <p className="text-neutral-500">Loading projects…</p>}
        {projects.isError && <ErrorMessage message={readMessage(projects.error)} />}
        {projects.isSuccess && <ProjectList projects={projects.data} />}
      </Panel>
    </>
  );
}