import Image from "next/image";
import Link from "next/link";

export default function SocialChannelCard({ channel }) {
    const { platform, handle, url, icon, color, textColor } = channel;

    return (
        <div className="flex flex-col rounded-xl overflow-hidden border border-border hover:-translate-y-0.5 transition-transform duration-200">
            <div
                className="flex flex-col items-center gap-3 px-6 py-8"
                style={{ backgroundColor: color }}
            >
                <Image
                    src={icon}
                    alt={platform}
                    width={32}
                    height={32}
                    className="w-8 h-8"
                    style={{ filter: "brightness(0) invert(1)" }}
                />
                <div className="text-center">
                    <p
                        className="font-bold text-white text-lg leading-none"
                        style={{ fontFamily: "var(--font-playfair)" }}
                    >
                        {platform}
                    </p>
                    <p className="text-white/70 text-xs mt-1">{handle}</p>
                </div>
            </div>
            <div className="p-4 bg-surface">
                <Link
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-xs tracking-widest uppercase px-4 py-2 rounded border border-white/25 transition-opacity duration-200 hover:opacity-85"
                    style={{ backgroundColor: color, color: textColor }}
                >
                    Seguir →
                </Link>
            </div>
        </div>
    );
}
