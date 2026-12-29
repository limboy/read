import { useEffect, useRef, useState } from "react";
import { Popover } from "@base-ui/react/popover";
import { cn } from "@/lib/utils";

export interface Heading {
  level: 2 | 3;
  text: string;
  id: string;
}

/** How far down the window a heading must rise to count as being read. */
const READING_LINE = 0.4;
/** A heading this close to the top, in pixels, was most likely jumped to. */
const JUMP_ZONE = 64;

/** Index of the section being read, or -1 above the first heading. */
function useActiveHeading(headings: Heading[]): number {
  const [active, setActive] = useState(-1);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const { scrollHeight } = document.documentElement;
      const atEnd = window.scrollY + window.innerHeight >= scrollHeight - 2;
      const line = window.innerHeight * READING_LINE;
      const tops = headings.map(
        ({ id }) =>
          document.getElementById(id)?.getBoundingClientRect().top ?? Infinity,
      );
      // After a short section the next heading is above the line as well.
      const jumpedTo = tops.findIndex((top) => top >= 0 && top <= JUMP_ZONE);
      if (jumpedTo >= 0) setActive(jumpedTo);
      else if (atEnd && window.scrollY > 0) setActive(headings.length - 1);
      else setActive(tops.findLastIndex((top) => top <= line));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [headings]);

  return active;
}

/** The titles. Rendered only while open, so it always starts at the current one. */
function ContentsList({
  headings,
  active,
}: {
  headings: Heading[];
  active: number;
}) {
  const listRef = useRef<HTMLOListElement>(null);

  // Keep the current section in view in a list too long to fit.
  useEffect(() => {
    const list = listRef.current;
    const current = list?.children[active] as HTMLElement | undefined;
    if (!list || !current) return;
    const { offsetTop: top, offsetHeight: height } = current;
    if (top < list.scrollTop || top + height > list.scrollTop + list.clientHeight) {
      list.scrollTop = top - (list.clientHeight - height) / 2;
    }
  }, [active]);

  const handleClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    history.replaceState(history.state, "", `#${encodeURIComponent(id)}`);
  };

  return (
    <ol
      ref={listRef}
      className="relative flex min-h-0 flex-col gap-1 overflow-y-auto overscroll-contain [scrollbar-width:none]"
    >
      {headings.map((h, i) => (
        <li key={h.id}>
          <a
            href={`#${encodeURIComponent(h.id)}`}
            title={h.text}
            aria-current={i === active ? "location" : undefined}
            onClick={(e) => handleClick(e, h.id)}
            className={cn(
              "block truncate rounded-md py-1 pr-1.5 transition-colors duration-250 hover:bg-foreground/5 hover:text-foreground",
              h.level === 2
                ? "pl-1.5 text-foreground/70"
                : "pl-4.5 text-foreground/55",
              i === active && "text-foreground",
            )}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * A rail of marks in the margin, one per section. Clicking it opens the titles
 * beside it; they stay open while reading, until dismissed.
 */
export function TableOfContents({ headings }: { headings: Heading[] }) {
  const active = useActiveHeading(headings);

  if (headings.length < 4) return null;

  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label="Contents"
        className="fixed top-1/2 left-2 z-40 hidden max-h-[70vh] -translate-y-1/2 cursor-pointer flex-col items-end rounded-lg px-2 py-1.5 transition duration-250 hover:bg-foreground/5 active:scale-[0.99] min-[51rem]:flex"
      >
        {headings.map((h, i) => (
          // Marks sit closer together when there are too many to fit.
          <span
            key={h.id}
            className="flex min-h-0 flex-[0_1_0.84375rem] items-center"
          >
            <span
              className={cn(
                "block h-[1.5px] transition-colors duration-250",
                h.level === 2 ? "w-3 bg-foreground/40" : "w-2.5 bg-foreground/25",
                i === active && "bg-foreground",
              )}
            />
          </span>
        ))}
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner
          side="right"
          align="center"
          sideOffset={8}
          collisionPadding={16}
          positionMethod="fixed"
          className="z-50"
        >
          {/* Slightly narrower where the full width would just touch the text. */}
          <Popover.Popup className="flex max-h-[min(80vh,var(--available-height))] w-64.5 xl:max-[84rem]:w-56 origin-(--transform-origin) flex-col gap-1 rounded-lg border border-border bg-popover p-2 text-[0.9375rem] leading-5 shadow-md outline-none transition duration-250 ease-[cubic-bezier(0.19,1,0.22,1)] data-ending-style:-translate-x-2 data-ending-style:scale-[0.975] data-ending-style:opacity-0 data-starting-style:-translate-x-2 data-starting-style:scale-[0.975] data-starting-style:opacity-0">
            <Popover.Title className="p-1.5 text-[0.6875rem] leading-4 font-medium tracking-wide uppercase">
              Contents
            </Popover.Title>
            <ContentsList headings={headings} active={active} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
