import { Link } from "react-router";
import { Panel } from "../components/Panel";

export function NotFoundPage() {
    return (
        <Panel title="Page not found">
            <p>
                <Link to="/projects">Back to projects</Link>
            </p>
        </Panel>
    )
}