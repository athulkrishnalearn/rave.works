import NavDock from "@/components/NavDock";

export default function FeedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-background text-foreground">
            {/* Navigation - persistent across feed/explore */}
            <NavDock />

            {/* Main Scrollable Area */}
            <main className="flex-1 w-full relative z-0">
                {children}
            </main>

            {/* Optional: Right Sidebar for Desktop (Suggested Users/Campaigns) */}
            <aside className="hidden lg:block w-80 sticky top-0 h-screen border-l border-border p-6 bg-background/50 backdrop-blur-sm">
                <div className="mb-6">
                    <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4">Trending Campaigns</h3>
                    {/* Placeholder for trending */}
                    <div className="space-y-4">
                        <div className="h-24 rounded-2xl bg-muted/40 animate-pulse" />
                        <div className="h-24 rounded-2xl bg-muted/40 animate-pulse" />
                    </div>
                </div>
            </aside>
        </div>
    );
}
