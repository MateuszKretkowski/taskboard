import type { TaskResponse, TaskStatus } from "../api/types";

export type TaskAction = "Start" | "Complete" | "Reopen"

export function allowedActions(action: TaskStatus): TaskAction[] {
    switch (action) {
        case "Todo":
            return ["Start", "Complete"];
        case "Done":
            return ["Reopen"]
        case "InProgress":
            return ["Complete"]
    }
}

export const actionLabels: Record<TaskAction, string> = {
    "Start": "Rozpocznij",
    "Complete": "Ukoncz",
    "Reopen": "Otworz"
};

export function predictTaskAfter(task: TaskResponse, action: TaskAction): TaskResponse {
  switch (action) {
    case 'Start':
      return { ...task, status: 'InProgress' };
    case 'Complete':
      return { ...task, status: 'Done' };
    case 'Reopen':
      return { ...task, status: 'Todo', completedAt: null };
  }
}