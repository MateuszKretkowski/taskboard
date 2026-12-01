import { useAuth } from "./session";
import { Navigate, Outlet, useLocation } from "react-router";

export function RequireAuth() {
    const { session } = useAuth();
    const location = useLocation();
    
    if (session.kind === 'checking') {
        return (
            <p className="text-gray-500">Sprawdzam sesje...</p>
        )
    }

    if (session.kind === 'anonymous') {
        return <Navigate to='/login' replace state={{ from: location.pathname + location.search }} />;
    }

    return <Outlet />
}