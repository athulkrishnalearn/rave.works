"use client";

import { ArrowLeft, Save, User, MapPin, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function SettingsPage() {
    const [saved, setSaved] = useState(false);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="min-h-screen pb-24 md:pl-20 md:pb-0 pt-8 px-4 max-w-2xl mx-auto">
            <Link href="/profile" className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-6 hover:text-black transition-colors">
                <ArrowLeft size={16} /> Back to Profile
            </Link>

            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-black uppercase tracking-tight">Settings</h1>
                {saved && <span className="text-sm font-bold text-green-600 bg-green-100 px-3 py-1 rounded-full animate-pulse">Saved Checks</span>}
            </div>

            <div className="bg-card border-2 border-border rounded-xl p-6 md:p-8 space-y-8">

                {/* Profile Picture Section */}
                <div className="flex items-center gap-6">
                    <div className="w-24 h-24 rounded-full bg-black border-4 border-muted relative overflow-hidden">
                        {/* Img placeholder */}
                    </div>
                    <button className="text-sm font-bold uppercase border-b-2 border-black pb-0.5 hover:text-muted-foreground transition-colors">
                        Change Photo
                    </button>
                </div>

                <form className="space-y-6" onSubmit={handleSave}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider flex items-center gap-2"><User size={14} /> Display Name</label>
                            <input type="text" defaultValue="CyberGoth99" className="w-full bg-background border-2 border-border rounded-lg p-3 font-bold" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider flex items-center gap-2"><MapPin size={14} /> Location</label>
                            <input type="text" defaultValue="Berlin, DE" className="w-full bg-background border-2 border-border rounded-lg p-3" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider">Bio</label>
                        <textarea
                            className="w-full bg-background border-2 border-border rounded-lg p-3 min-h-[100px] text-sm resize-none"
                            defaultValue="Specializing in dark, industrial-style 3D visuals for techno labels and underground events."
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider flex items-center gap-2"><LinkIcon size={14} /> Website / Portfolio</label>
                        <input type="url" defaultValue="https://cybergoth.art" className="w-full bg-background border-2 border-border rounded-lg p-3 font-mono text-sm" />
                    </div>

                    <div className="pt-4 border-t-2 border-border">
                        <button type="submit" className="tactile-btn w-full py-3 flex items-center justify-center gap-2">
                            <Save size={18} /> SAVE CHANGES
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
