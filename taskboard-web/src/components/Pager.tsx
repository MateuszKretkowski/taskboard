type PagerProps = {
    page: number,
    totalPages: number,
    onChange: (page: number) => void
};

export function Pager({ page, totalPages, onChange }: PagerProps) {
    if (totalPages <= 1) {
        return (
            null
        );
    }
 
    return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      <span className="text-neutral-500">
        Page {page} of {totalPages}
      </span>
      <button type="button" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </div>
    );
}