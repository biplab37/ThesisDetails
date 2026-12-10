import { ThemeToggle } from "./themetoggle"
export function Header() {
    return (
        <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md">
            <div className="flex h-20 w-full items-center justify-between px-6 sm:px-10">
                <div className="flex items-center gap-8">
                    <a
                        href="#thesis"
                        className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-foreground"
                    >
                        <span>BM</span>
                    </a>

                    <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-foreground">
                        <a href="#thesis" className="transition-colors hover:text-foreground">
                            Thesis
                        </a>
                        <a href="#defense" className="transition-colors hover:text-foreground">
                            Slides
                        </a>
                        <a href="#packages" className="transition-colors hover:text-foreground">
                            Julia Packages
                        </a>
                        <a href="#publications" className="transition-colors hover:text-foreground">
                            Publications
                        </a>
                    </nav>
                </div>

                {/* Flush-right theme switcher */}
                <div className="flex items-center">
                    <ThemeToggle />
                </div>
            </div>
        </header>
        )
}