import { SOCIAL_LINKS } from "@/lib/data";

export default function Footer() {
    return (
        <footer className="bg-muted/30 py-12 border-t border-white/5">
            <div className="container mx-auto px-6 flex flex-col items-center justify-center space-y-6">
                <h2 className="text-2xl font-bold tracking-tighter">Rishabh.</h2>
                <div className="flex space-x-6">
                    {Object.entries(SOCIAL_LINKS).map(([key, href]) => (
                        key !== "email" && (
                            <a
                                key={key}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground transition-colors capitalize"
                            >
                                {key}
                            </a>
                        )
                    ))}
                </div>
                <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Rishabh. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
