import type { ReactNode } from "react";

type PanelProps = {
    title: string;
    children: ReactNode;
};

export function Panel({ title, children }: PanelProps) {
    return (
        <div className="mb-6 grid gap-5 rounded-xl border border-neutral-200 bg-white p-8 shadow-sm">
            <h2>{title}</h2>
            {children}
        </div>
    );
}