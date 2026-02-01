"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, PlusCircle, MessageSquare, User, Briefcase } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Sidebar() {
    const pathname = usePathname();
    const { user } = useAuth();

    // Determine profile link dynamically
    // In a real app we'd use a unique username or ID.
    // Assuming user.name is safe for URL for prototype.
    const profileHref = user ? `/profile/${user.name.toLowerCase().replace(/\s+/g, '')}` : '/login';

    const navItems = [
        { href: "/", icon: Home, label: "Feed" },
        { href: "/explore", icon: Search, label: "Explore" },
        { href: "/create", icon: PlusCircle, label: "Create" },
        { href: "/dashboard", icon: Briefcase, label: "Dashboard" },
        { href: profileHref, icon: User, label: "Profile" },
    ];

    return (
        <aside className="fixed bottom-0 left-0 w-full md:left-0 md:top-0 md:h-screen md:w-20 bg-background border-t md:border-t-0 md:border-r border-border z-50 flex md:flex-col items-center justify-around md:justify-center gap-1 md:gap-8 py-3 md:py-0">
            {navItems.map(({ href, icon: Icon, label }) => {
                const isActive = pathname === href;
                return (
                    <Link
                        key={href}
                        href={href}
                        className={`flex flex-col items-center gap-1 text-[10px] uppercase font-bold tracking-wider transition-colors p-2 rounded-lg ${isActive ? 'text-foreground bg-muted' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        <Icon strokeWidth={isActive ? 2.5 : 1.5} size={24} />
                        <span className="md:hidden">{label}</span>
                    </Link>
                );
            })}
        </aside>
    );
}
