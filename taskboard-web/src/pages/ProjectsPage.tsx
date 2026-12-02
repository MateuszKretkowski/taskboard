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
      <Panel title="Projekty">
        <TextForm
          label="Nowy projekt"
          placeHolder="np. Dom"
          maxLength={100}
          submitLabel="Utwórz"
          serverField="Name"
          onSubmit={handleCreate}
        />
        {projects.isPending && <p className="text-gray-500">Ładowanie projektów…</p>}
        {projects.isError && <ErrorMessage message={readMessage(projects.error)} />}
        {projects.isSuccess && <ProjectList projects={projects.data} />}
      </Panel>
    </>
  );
}