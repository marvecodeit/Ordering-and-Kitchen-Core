import { SessionUser } from "../../types";
import { Badge } from "../Badge";

interface RolePassProps {
  user: SessionUser;
  readOnly?: boolean;
}

export function RolePass({ user, readOnly = false }: RolePassProps) {
  return (
    <aside className="flex flex-col justify-center border-t-dash-lg border-cream-50/20 bg-plum-700 px-6 py-4 lg:w-1/4 lg:min-w-16 lg:border-t-0 lg:border-l-dash-lg ">
      <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-widest text-cream-100/70 ">
        <span className=" ">Role pass</span>
        <span className=" ">K&C / 01</span>
      </div>

      <div className="flex flex-wrap items-center gap-2 ">
        <h2 className="font-playfair text-xl text-cream-50 md:text-2xl ">
          {user.role}{" "}
        </h2>

        {readOnly && <Badge>Read only</Badge>}
      </div>

      <p className="mt-2 text-xs text-cream-100/80 ">
        {user.cafe ?? "All cafes"}
        {user.station && `. ${user.station}`}
      </p>

      <div
        aria-hidden="true"
        className="mt-4 h-3 w-24 hidden md:block "
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #c7a07a 0px, #c7a07a 2px, transparent 2px, transparent 4px, #c7a07a 4px, #c7a07a 5px, transparent 5px, transparent 7px)",
        }}
      />
    </aside>
  );
}
