import { useAuth } from "../auth/AuthContext";
import { Button } from "../components/Button";
import { DetailRow } from "../components/DetailRow";
import { formatDateTime } from "../utils/date";

export function HomePage() {
  const { session, signOut } = useAuth();
  if (!session) return null;

  const { user, expiresAt } = session;
  const ends = formatDateTime(expiresAt);

  const rows: [string, string][] = [
    ["Role", user.role || "Not set"],
    ["Cafe", user.cafe ?? "All Cafes"],
    ...(user.station
      ? ([["Station", user.station]] as [string, string][])
      : []),
    ["Session ends", ends],
  ];

  return (
    <main className="font-inter min-h-screen grid place-items-center px-6 py-8">
      <div className="w-full max-w-lg ">
        <h1 className="mb-4 font-playfair text-3xl leading-6 font-semibold md:text-4xl ">
          Hello, {user.name}!
        </h1>
        <p className="mb-6 text-sm text-ink-soft md:text-base ">
          You are signed in. Your screens appear here as they are built.
        </p>

        <dl className="mb-7 border-t-2 border-line ">
          {rows.map(([term, value]) => (
            <DetailRow key={term} label={term} value={value} />
          ))}
        </dl>

        <Button variant="quiet" type="button" onClick={signOut}>
          Sign out
        </Button>
      </div>
    </main>
  );
}
