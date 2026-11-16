import Image from "next/image";
import Link from "next/link";

export default function FormacionCard({ formacion }) {
    const { eyebrow, title, description, image, href, external, price, priceNote, cta, closed } = formacion;

    const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
    const layout = "group flex flex-col md:flex-row md:items-center justify-between gap-6 border border-border rounded-xl p-6 bg-surface";

    // A closed course is shown greyed out and is not a link.
    const Card = closed ? "div" : Link;
    const cardProps = closed
        ? { "aria-disabled": "true", className: `${layout} grayscale opacity-60` }
        : {
              href,
              ...externalProps,
              className: `${layout} transition-[border-color,transform] duration-300 ease-out-strong hover:border-accent/50 hover:-translate-y-1 active:scale-[0.99]`,
          };

    return (
        <Card {...cardProps}>
            <div className="flex items-center gap-5">
                <div className="relative w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-xl overflow-hidden border border-border">
                    <Image src={image} alt={title} fill sizes="96px" className="object-cover" />
                </div>
                <div className="flex flex-col gap-2">
                    <span className="text-xs tracking-widest uppercase text-accent">{eyebrow}</span>
                    <h2
                        className={`text-xl font-bold text-foreground transition-colors duration-200 ${closed ? "" : "group-hover:text-accent"}`}
                        style={{ fontFamily: "var(--font-playfair)" }}
                    >
                        {title}
                    </h2>
                    <p className="text-xs text-muted leading-relaxed max-w-md">{description}</p>
                </div>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
                {price && (
                    <p
                        className="text-2xl font-black text-foreground"
                        style={{ fontFamily: "var(--font-playfair)" }}
                    >
                        {price}{" "}
                        <span
                            className="text-[10px] tracking-widest uppercase text-muted font-normal"
                            style={{ fontFamily: "var(--font-ibm-mono)" }}
                        >
                            {priceNote}
                        </span>
                    </p>
                )}
                <span className={closed ? "text-xs tracking-widest uppercase px-4 py-2 rounded border border-border text-muted" : "text-xs tracking-widest uppercase px-4 py-2 rounded border border-accent/40 text-accent group-hover:bg-accent group-hover:text-background transition-colors duration-200"}>
                    {cta}
                </span>
            </div>
        </Card>
    );
}
