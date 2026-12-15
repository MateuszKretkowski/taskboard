import { Link } from "react-router";
import type { ProjectSummaryResponse } from "../api/types";

type projectListProps = {
    projects: ProjectSummaryResponse[],
}

export function ProjectList({ projects }: projectListProps) {
    if (projects.length === 0) {
        return <p className="text-neutral-500">No projects yet.</p>;
    }

    return (
    <ul className="grid gap-3">
      {projects.map(project => (
        <li key={project.id} className="grid gap-2 rounded-lg border border-neutral-200 bg-white px-5 py-4">
          <div className="flex items-center gap-3">
            <Link className="font-semibold" to={`/projects/${project.id}`}>{project.name}</Link>
            {project.isArchived && (
              <span className="rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-white bg-neutral-500">Archived</span>
            )}
          </div>
          <small>
            {project.openTaskCount} open, {project.doneTaskCount} done
          </small>
        </li>
      ))}
    </ul>
  );
}