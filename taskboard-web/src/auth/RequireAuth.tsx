import { useAuth } from "./session";
import { Navigate, Outlet, useLocation } from "react-router";

export function RequireAuth() {
    const { session } = useAuth();
    const location = useLocation();
    
    if (session.kind === 'checking') {
        return (
            <p className="text-neutral-500">Checking session…</p>
        )
    }

    if (session.kind === 'anonymous') {
        return <Navigate to='/login' replace state={{ from: location.pathname + location.search }} />;
    }

    return <Outlet />
}