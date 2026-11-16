import Link from "next/link";

// Project tile wrapper: an external link when the project has a URL, otherwise a
// focusable, non-clickable element (keeps the hover/focus tooltip working).
export default function ProjectLink({ href, children, ...props }) {
    if (!href) {
        return (
            <span tabIndex={0} aria-disabled="true" {...props}>
                {children}
            </span>
        );
    }
    return (
        <Link href={href} target="_blank" rel="noopener noreferrer" {...props}>
            {children}
        </Link>
    );
}
