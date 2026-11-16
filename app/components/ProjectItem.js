import Image from "next/image";
import ProjectLink from "./ProjectLink";
import Tip from "./Tip";
import { PROJECT_STATUS } from "../lib/projects";

// Same tile as the home page: the logo fills a white rounded square edge to edge,
// `label` logos get a caption inside, `padded` logos get a white margin,
// and deprecated projects show their logo in black and white.
export default function ProjectItem({ project }) {
    const { name, image, url, blurb, label, padded, status } = project;
    const logo = PROJECT_STATUS[status]?.logo ?? "";

    return (
        <div className="group/tip relative">
            <ProjectLink
                href={url}
                aria-label={name}
                className="group flex w-24 flex-col items-center gap-3 text-center"
            >
                <div className={`relative flex w-16 h-16 md:w-20 md:h-20 flex-col items-center justify-center gap-1 rounded-2xl overflow-hidden border bg-white transition-transform duration-300 group-hover:-translate-y-1 border-border`}>
                    {label ? (
                        <>
                            <Image src={image} alt="" width={36} height={36} className={`w-8 h-8 md:w-9 md:h-9 ${logo}`} />
                            <span className="text-[10px] font-bold leading-none text-neutral-900">{label}</span>
                        </>
                    ) : (
                        <Image src={image} alt="" fill className={`object-contain ${padded ? "p-3" : ""} ${logo}`} />
                    )}
                </div>
                <span className="text-[10px] leading-snug tracking-widest uppercase text-muted group-hover:text-accent transition-colors duration-200">
                    {name}
                </span>
            </ProjectLink>
            <Tip title={name} status={status}>{blurb}</Tip>
        </div>
    );
}
