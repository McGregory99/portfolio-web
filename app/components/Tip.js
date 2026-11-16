import { PROJECT_STATUS } from "../lib/projects";

// Hover tooltip for project tiles. The parent needs `group/tip relative`.
// Anchored left, not centred, so it never overflows the viewport on mobile.
export default function Tip({ title, status, children }) {
    const s = status ? PROJECT_STATUS[status] : null;

    return (
        <span
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-0 z-10 mb-3 w-56 translate-y-1 rounded-lg border border-border bg-surface px-3 py-2 text-left text-xs leading-snug text-foreground opacity-0 shadow-lg transition duration-150 group-hover/tip:translate-y-0 group-hover/tip:opacity-100 group-focus-within/tip:translate-y-0 group-focus-within/tip:opacity-100"
        >
            {s && <span className={`block mb-1 text-[10px] font-bold tracking-widest uppercase ${s.text}`}>{s.label}</span>}
            <strong className="block mb-0.5">{title}</strong>
            <span className="text-muted">{children}</span>
            <span className="absolute left-[22px] top-full border-x-[6px] border-t-[6px] border-x-transparent border-t-[var(--color-border)]" />
        </span>
    );
}
