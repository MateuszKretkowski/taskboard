import { parseStatusFilter, type StatusFilterValue } from "../domain/statusFilter";

type StatusFilterProps = {
    value: StatusFilterValue
    onChange: (value: StatusFilterValue) => void
}

export function StatusFilter({ value, onChange }: StatusFilterProps) {
    return (
        <div className="flex items-center gap-3 font-semibold">
            Show
            <select value={value} onChange={event => onChange(parseStatusFilter(event.target.value))}>
                <option value="All">All</option>
                <option value="Todo">To do</option>
                <option value="InProgress">In progress</option>
                <option value="Done">Done</option>
            </select>
        </div>
    );
}