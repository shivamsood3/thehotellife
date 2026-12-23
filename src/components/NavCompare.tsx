"use client";

import { useState } from "react";

/**
 * Temporary. Switches between the two nav bar proposals; the layout leaves it
 * out of production. Remove it once a version has been chosen.
 */
export default function NavCompare({ initial }: { initial: "a" | "b" }) {
  const [version, setVersion] = useState(initial);
  return (
    <div role="group" aria-label="Nav bar version" className="fixed bottom-4 left-1/2 z-[60] flex -translate-x-1/2 gap-1 rounded-full bg-white p-1 shadow-lg">
      {(["a", "b"] as const).map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={version === id}
          onClick={() => {
            document.documentElement.dataset.nav = id;
            setVersion(id);
          }}
          className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap ${version === id ? "bg-ink text-paper" : "text-ink"}`}
        >
          {id === "a" ? "A: solid" : "B: clear"}
        </button>
      ))}
    </div>
  );
}
