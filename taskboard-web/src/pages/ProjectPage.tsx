import { Link, useParams } from "react-router";
import { ApiError, readMessage } from "../api/client";
import { NotFoundPage } from "./NotFoundPage";
import { ErrorMessage } from "../components/ErrorMessage";
import { ProjectTasksPanel } from "./ProjectTasksPanel";
import { useProject } from "../queries/projects";

export function ProjectPage() {
  const { projectId = "" } = useParams();
  const project = useProject(projectId);

  if (
    project.isError &&
    project.error instanceof ApiError &&
    project.error.status === 404
  ) {
    return <NotFoundPage />;
  }

  return (
    <>
      <p>
        <Link to="/projects">‹ Wszystkie projekty</Link>
      </p>
      {project.isPending && (
        <p className="text-gray-500">Ładowanie projektu…</p>
      )}
      {project.isError && <ErrorMessage message={readMessage(project.error)} />}
      {project.isSuccess && (
        <ProjectTasksPanel
          key={project.data.id}
          projectId={project.data.id}
          title={project.data.title}
        />
      )}
    </>
  );
}
