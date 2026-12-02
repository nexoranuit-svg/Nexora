import type { World } from "../lib/content";

export default function Badge({ world }: { world: World }) {
  return world === "past" ? (
    <span className="badge badge-verified" title="Réalisation réelle, datée et sourcée">
      <span aria-hidden="true">✓</span> Verified historical achievement
    </span>
  ) : (
    <span className="badge badge-concept" title="Invention imaginée : elle n'existe pas aujourd'hui">
      <span aria-hidden="true">✦</span> Future concept
    </span>
  );
}
