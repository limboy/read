import { useState } from "react";

export interface Heading {
  level: 2 | 3;
  text: string;
  id: string;
}

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [open, setOpen] = useState(false);

  if (headings.length < 4) return null;

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${encodeURIComponent(id)}`);
    }
    setOpen(false);
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
      )}
      <div className="hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 z-50 items-center gap-2">
        {/* Lines indicator — always visible, background only on hover/active */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle table of contents"
          className={`px-2 py-2 rounded-lg transition-colors ${
            open ? "bg-muted" : "hover:bg-muted"
          }`}
        >
          <div className="flex flex-col items-end gap-1.5 max-h-[60vh] overflow-hidden">
            {headings.map((h, i) => (
              <div
                key={i}
                className={`h-[1.5px] flex-shrink-0 rounded-full bg-muted-foreground/50 ${
                  h.level === 2 ? "w-4" : "w-2.5"
                }`}
              />
            ))}
          </div>
        </button>

        {/* Popover — appears to the right when open */}
        {open && (
          <div className="rounded-xl border border-border bg-popover shadow-lg px-5 py-4 w-72 max-h-[70vh] overflow-y-auto">
            <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-3">
              Contents
            </p>
            <div>
              {headings.map((h, i) => (
                <a
                  key={i}
                  href={`#${encodeURIComponent(h.id)}`}
                  onClick={(e) => handleClick(e, h.id)}
                  className={`block py-1 truncate no-underline transition-colors ${
                    h.level === 2
                      ? "text-sm text-foreground/80 hover:text-foreground"
                      : "text-sm text-muted-foreground pl-3 hover:text-foreground/80"
                  }`}
                  title={h.text}
                >
                  {h.text}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
