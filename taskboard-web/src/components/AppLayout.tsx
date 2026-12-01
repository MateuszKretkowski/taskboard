import { Link, Outlet } from "react-router";
import { useAuth } from "../auth/session";

export function AppLayout() {
  const { session, signOut } = useAuth();
  return (
    <div>
      <header className="mb-6 flex items-center justify-between">
        <Link to="/projects">TaskBoard</Link>
        {session.kind === "authenticated" && (
          <span className="text-gray-500">{session.user.email}</span>
        )}
        <button onClick={signOut}>Wyloguj sie</button>
      </header>
      <Outlet />
    </div>
  );
}
