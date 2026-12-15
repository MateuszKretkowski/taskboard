import { Navigate, useLocation, useNavigate } from "react-router";
import { useAuth } from "../auth/session";
import { Panel } from "../components/Panel";
import { LoginForm } from "../components/LoginForm";

export function LoginPage() {
    const { session, signedIn } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = (location.state as { from?: string } | null)?.from ?? '/projects';

    if (session.kind === 'authenticated') {
        return <Navigate to={from} replace />
    }

 return (
    <Panel title="Welcome to TaskBoard">
      <LoginForm
        onLoggedIn={user => {
          signedIn(user);
          navigate(from, { replace: true });
        }}
      />
    </Panel>
  );
}