import { cn } from "@/lib/utils";
import { Drawer } from "@base-ui/react/drawer";
import { useEffect, useMemo, useState } from "react";

export function SidebarToggleIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="1" y="2" width="22" height="20" rx="4" />
      <rect x="4" y="5" width="2" height="14" rx="2" fill="currentColor" />
    </svg>
  );
}

export interface SubdirItem {
  name: string;
  title: string;
  title_zh?: string;
}

interface SidebarNavProps {
  subdirs: SubdirItem[];
  active: string;
  onSelect: (name: string) => void;
  preferredLang?: "en" | "zh";
}

interface SidebarTreeNode {
  key: string;
  label: string;
  label_zh?: string;
  path?: string;
  children: SidebarTreeNode[];
}

function formatPathSegmentLabel(segment: string): { en: string; zh?: string } {
  const withoutPrefix = segment.replace(/^\d+-/, "");

  let zh: string | undefined = undefined;
  const months: Record<string, string> = {
    january: "1月",
    february: "2月",
    march: "3月",
    april: "4月",
    may: "5月",
    june: "6月",
    july: "7月",
    august: "8月",
    september: "9月",
    october: "10月",
    november: "11月",
    december: "12月",
  };
  if (months[withoutPrefix.toLowerCase()]) {
    zh = months[withoutPrefix.toLowerCase()];
  }

  if (!withoutPrefix.includes("-")) {
    return {
      en: withoutPrefix.charAt(0).toUpperCase() + withoutPrefix.slice(1),
    };
  }

  return {
    en: withoutPrefix
      .split("-")
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
  };
}

function buildSidebarTree(subdirs: SubdirItem[]): SidebarTreeNode[] {
  type MutableTreeNode = SidebarTreeNode & {
    childrenMap: Map<string, MutableTreeNode>;
  };

  const root = new Map<string, MutableTreeNode>();

  for (const item of subdirs) {
    const parts = item.name.split("/").filter(Boolean);
    let level = root;
    let currentPath = "";

    for (let i = 0; i < parts.length; i += 1) {
      const part = parts[i];
      currentPath = currentPath ? `${currentPath}/${part}` : part;
      let node = level.get(part);

      if (!node) {
        const labels = formatPathSegmentLabel(part);
        node = {
          key: currentPath,
          label: labels.en,
          label_zh: labels.zh,
          children: [],
          childrenMap: new Map<string, MutableTreeNode>(),
        };
        level.set(part, node);
      }

      if (i === parts.length - 1) {
        node.label = item.title;
        if (item.title_zh) {
          node.label_zh = item.title_zh;
        }
        node.path = item.name;
      }

      level = node.childrenMap;
    }
  }

  const toSortedList = (nodes: MutableTreeNode[]): SidebarTreeNode[] =>
    nodes.map((node) => ({
      key: node.key,
      label: node.label,
      label_zh: node.label_zh,
      path: node.path,
      children: toSortedList(Array.from(node.childrenMap.values())),
    }));

  return toSortedList(Array.from(root.values()));
}

function getAncestorPaths(path: string): string[] {
  const parts = path.split("/").filter(Boolean);
  const ancestors: string[] = [];
  let current = "";
  for (const part of parts.slice(0, -1)) {
    current = current ? `${current}/${part}` : part;
    ancestors.push(current);
  }
  return ancestors;
}

function SidebarNav({
  subdirs,
  active,
  onSelect,
  preferredLang = "en",
}: SidebarNavProps) {
  const tree = useMemo(() => buildSidebarTree(subdirs), [subdirs]);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!active) return;
    const ancestors = getAncestorPaths(active);
    if (ancestors.length === 0) return;
    setExpanded((prev) => {
      const next = { ...prev };
      for (const key of ancestors) {
        next[key] = true;
      }
      return next;
    });
  }, [active]);

  const toggle = (key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderNodes = (nodes: SidebarTreeNode[], depth = 0) =>
    nodes.map((node) => {
      const hasChildren = node.children.length > 0;
      const isExpanded =
        expanded[node.key] ?? active.startsWith(`${node.key}/`);
      const isActive = node.path === active;
      return (
        <li key={node.key}>
          <div className="flex items-center gap-1">
            {hasChildren ? (
              <button
                onClick={() => toggle(node.key)}
                className="h-6 w-6 shrink-0 rounded text-muted-foreground hover:text-foreground hover:bg-gray-200/80"
                aria-label={isExpanded ? "Collapse folder" : "Expand folder"}
                title={isExpanded ? "Collapse folder" : "Expand folder"}
              >
                {isExpanded ? "▾" : "▸"}
              </button>
            ) : (
              <span className="h-6 w-6 shrink-0" />
            )}
            <button
              onClick={() => {
                if (hasChildren) {
                  toggle(node.key);
                  return;
                }
                if (node.path) {
                  onSelect(node.path);
                }
              }}
              disabled={!node.path && !hasChildren}
              className={cn(
                "w-full text-left rounded-md text-sm transition-colors px-2 py-1.5",
                isActive
                  ? "bg-gray-200/80 text-accent-foreground"
                  : node.path || hasChildren
                    ? "text-muted-foreground hover:text-foreground hover:bg-gray-200/80"
                    : "text-muted-foreground/70",
              )}
              style={{ paddingLeft: `${depth * 12 + 8}px` }}
            >
              {preferredLang === "zh" && node.label_zh
                ? node.label_zh
                : node.label}
            </button>
          </div>
          {hasChildren && isExpanded ? (
            <ul className="space-y-1">
              {renderNodes(node.children, depth + 1)}
            </ul>
          ) : null}
        </li>
      );
    });

  return (
    <nav className="p-4">
      <ul className="space-y-1">{renderNodes(tree)}</ul>
    </nav>
  );
}

interface SubdirSidebarProps {
  title?: string;
  subdirs: SubdirItem[];
  active: string;
  onSelect: (name: string) => void;
  width?: number;
  headerExtra?: React.ReactNode;
  preferredLang?: "en" | "zh";
  title_zh?: string;
}

export function SubdirSidebar({
  title,
  title_zh,
  subdirs,
  active,
  onSelect,
  width,
  headerExtra,
  preferredLang,
}: SubdirSidebarProps) {
  return (
    <div
      className="hidden md:block shrink-0 border-r border-border sticky top-0 h-screen overflow-y-auto"
      style={{ width: `var(--sidebar-width, ${width}px)` }}
      suppressHydrationWarning
    >
      <div className="h-11 flex items-center justify-between px-4 border-b border-border gap-1 sticky top-0 bg-background z-10">
        <h2
          className="font-semibold text-sm truncate"
          title={title_zh ? `${title} (${title_zh})` : title}
        >
          {preferredLang === "zh" && title_zh ? title_zh : title}
        </h2>
        {headerExtra}
      </div>
      <SidebarNav
        subdirs={subdirs}
        active={active}
        onSelect={onSelect}
        preferredLang={preferredLang}
      />
    </div>
  );
}

interface SubdirDrawerProps {
  title?: string;
  subdirs: SubdirItem[];
  active: string;
  onSelect: (name: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  headerExtra?: React.ReactNode;
  preferredLang?: "en" | "zh";
  title_zh?: string;
}

export function SubdirDrawer({
  title,
  title_zh,
  subdirs,
  active,
  onSelect,
  open,
  onOpenChange,
  headerExtra,
  preferredLang,
}: SubdirDrawerProps) {
  const handleSelect = (name: string) => {
    onSelect(name);
    onOpenChange(false);
  };

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} swipeDirection="left">
      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Drawer.Popup className="fixed inset-y-0 left-0 z-50 w-64 flex flex-col bg-background border-r border-border shadow-lg transition-transform duration-300 data-ending-style:-translate-x-full data-starting-style:-translate-x-full">
          {(title || title_zh) && (
            <div className="h-11 shrink-0 flex items-center justify-between px-4 border-b border-border">
              <h2
                className="font-semibold text-sm truncate"
                title={title_zh ? `${title} (${title_zh})` : title}
              >
                {preferredLang === "zh" && title_zh ? title_zh : title}
              </h2>
              {headerExtra}
            </div>
          )}
          <div className="flex-1 overflow-y-auto">
            <SidebarNav
              subdirs={subdirs}
              active={active}
              onSelect={handleSelect}
              preferredLang={preferredLang}
            />
          </div>
        </Drawer.Popup>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
