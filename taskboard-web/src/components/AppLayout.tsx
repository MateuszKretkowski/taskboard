import { Link, Outlet } from "react-router";
import { useAuth } from "../auth/session";

export function AppLayout() {
  const { session, signOut } = useAuth();
  return (
    <div>
      <header className="mb-8 flex items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-white px-6 py-4 shadow-sm">
        <Link to="/projects" className="flex items-center gap-3 hover:no-underline">
          <span className="grid size-9 place-items-center rounded-lg bg-neutral-800 text-white">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12l5 5L20 7" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight text-neutral-900">TaskBoard</span>
        </Link>
        {session.kind === "authenticated" && (
          <div className="flex items-center gap-4">
            <span className="text-sm text-neutral-500">{session.user.email}</span>
            <button onClick={signOut}>Log out</button>
          </div>
        )}
      </header>
      <Outlet />
    </div>
  );
}
