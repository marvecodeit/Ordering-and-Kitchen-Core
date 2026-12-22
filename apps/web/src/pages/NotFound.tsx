import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export function NotFoundPage() {
  const { session, lastMode } = useAuth();

  return (
    <main className="min-h-screen grid place-items-center px-6">
      <div className="text-center">
        <p className="text-6xl font-semibold text-plum-700">404</p>

        <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>

        <p className="mt-3 mb-6 text-ink-soft">
          The page you are looking for does not exist.
        </p>

        <Link
          to={session ? "/dashboard" : `/signin/${lastMode}`}
          className="text-plum-700 font-semibold underline"
        >
          Return to TableTurn
        </Link>
      </div>
    </main>
  );
}
