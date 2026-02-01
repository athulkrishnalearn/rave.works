"use client";

import { useAuth } from "@/context/AuthContext";
import { ArrowRight, Briefcase, Zap } from "lucide-react";
import Link from 'next/link';

export default function CreatePage() {
    const { user } = useAuth();

    return (
        <div className="min-h-screen pt-20 px-4 max-w-2xl mx-auto pb-24 md:pb-0 md:pl-20">
            <h1 className="text-4xl font-black uppercase tracking-tighter mb-8 italic">Create</h1>

            <div className="grid gap-4">
                {/* RAVE HEAD OPTION */}
                {(!user || user.role === 'rave_head') && (
                    <Link href="/create/post">
                        <div className="group bg-card border-2 border-border hover:border-black rounded-xl p-8 transition-colors cursor-pointer relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors pointer-events-none" />
                            <div className="relative z-10 flex items-center justify-between">
                                <div>
                                    <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center mb-4">
                                        <Zap size={24} />
                                    </div>
                                    <h2 className="text-2xl font-black uppercase">Post Work</h2>
                                    <p className="text-muted-foreground mt-2 font-mono text-sm max-w-xs">
                                        Share your latest visuals, audio, or experiments.
                                    </p>
                                </div>
                                <ArrowRight className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                            </div>
                        </div>
                    </Link>
                )}

                {/* VENDOR OPTION */}
                {(!user || user.role === 'og_vendor') && (
                    <Link href="/create/campaign">
                        <div className="group bg-card border-2 border-border hover:border-black rounded-xl p-8 transition-colors cursor-pointer relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl group-hover:bg-green-500/20 transition-colors pointer-events-none" />
                            <div className="relative z-10 flex items-center justify-between">
                                <div>
                                    <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center mb-4">
                                        <Briefcase size={24} />
                                    </div>
                                    <h2 className="text-2xl font-black uppercase">New Campaign</h2>
                                    <p className="text-muted-foreground mt-2 font-mono text-sm max-w-xs">
                                        Hire creators for your next big project.
                                    </p>
                                </div>
                                <ArrowRight className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                            </div>
                        </div>
                    </Link>
                )}
            </div>
        </div>
    );
}
