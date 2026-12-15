import type { ProjectSummaryResponse } from "../api/types";

type ProjectHeaderProps = {
    projectSummaryResponse: ProjectSummaryResponse
}

export function ProjectHeader({ projectSummaryResponse }: ProjectHeaderProps) {
    const total: number = projectSummaryResponse.doneTaskCount + projectSummaryResponse.openTaskCount;
    return (
        <div>
            <div>
                <p>{projectSummaryResponse.name} {projectSummaryResponse.isArchived && <span>Archived</span>}</p>
            </div>
            <div>
                <p>{total === 0 ? 'No tasks' : `${projectSummaryResponse.openTaskCount} open, ${projectSummaryResponse.doneTaskCount} done`}</p>
            </div>
        </div>
    );
}