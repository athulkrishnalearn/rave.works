"use client";

import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Briefcase, MessageSquare, CheckCircle, Clock, XCircle, Search } from 'lucide-react';

export default function Dashboard() {
    const { user, token, isLoading: authLoading } = useAuth();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!token) return;

        async function fetchDashboard() {
            try {
                const res = await fetch('/api/dashboard', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const jsonData = await res.json();
                setData(jsonData);
            } catch (error) {
                console.error("Dashboard fetch error", error);
            } finally {
                setLoading(false);
            }
        }
        fetchDashboard();
    }, [token]);

    if (authLoading || loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="animate-pulse text-muted-foreground font-mono">LOADING DATA STREAM...</div>
            </div>
        );
    }

    if (!user) {
        return <div className="p-10 text-center">Please login</div>;
    }

    return (
        <div className="min-h-screen bg-background text-foreground pb-20 md:pb-0 font-sans">
            <Sidebar />

            <main className="md:pl-20 max-w-4xl mx-auto pt-8 px-4">
                <h1 className="text-3xl font-black uppercase tracking-tighter mb-8">
                    {user.role === 'og_vendor' ? 'Campaign Manager' : 'Gig Center'}
                </h1>

                {/* VENDOR DASHBOARD */}
                {user.role === 'og_vendor' && data?.campaigns && (
                    <div className="space-y-8">
                        {data.campaigns.map((camp: any) => (
                            <div key={camp._id} className="bg-card border-2 border-border rounded-xl overflow-hidden">
                                <div className="p-6 border-b border-border bg-muted/20 flex justify-between items-center">
                                    <div>
                                        <h2 className="text-xl font-bold uppercase">{camp.title}</h2>
                                        <p className="text-xs text-muted-foreground font-mono mt-1">
                                            STATUS: <span className="text-green-500">{camp.status}</span>
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-2xl font-black">{camp.appCount}</span>
                                        <p className="text-[10px] uppercase font-bold text-muted-foreground">Applicants</p>
                                    </div>
                                </div>
                                <div className="p-6">
                                    {camp.recentApps && camp.recentApps.length > 0 ? (
                                        <div className="space-y-4">
                                            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Recent Applicants</p>
                                            {camp.recentApps.map((app: any) => (
                                                <div key={app._id} className="flex items-center justify-between p-3 bg-background border border-border rounded-lg">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 bg-black rounded-full overflow-hidden">
                                                            {/* Placeholder for avatar */}
                                                            {app.applicant?.image && <img src={app.applicant.image} className="w-full h-full object-cover" />}
                                                        </div>
                                                        <span className="font-bold text-sm">{app.applicant?.name || 'Unknown User'}</span>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <button className="text-xs font-bold underline decoration-2 decoration-primary px-2">VIEW START</button>
                                                        <button
                                                            onClick={async () => {
                                                                if (!confirm('Hire this creator?')) return;
                                                                try {
                                                                    const res = await fetch('/api/project/init', {
                                                                        method: 'POST',
                                                                        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                                                                        body: JSON.stringify({ applicationId: app._id })
                                                                    });
                                                                    const d = await res.json();
                                                                    if (d.success) window.location.href = `/project/${d.project._id}`;
                                                                } catch (e) { alert('Failed to start project'); }
                                                            }}
                                                            className="bg-black text-white px-3 py-1 rounded text-[10px] font-black uppercase hover:bg-green-600 transition-colors"
                                                        >
                                                            HIRE
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                            <button className="w-full py-3 mt-2 border-2 border-black border-dashed rounded-lg text-xs font-black uppercase hover:bg-black hover:text-white transition-colors">
                                                View All Applications
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="text-center py-6 text-muted-foreground text-sm">
                                            No applications yet.
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* RAVE HEAD DASHBOARD */}
                {user.role !== 'og_vendor' && data?.applications && (
                    <section className="mb-12">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-black uppercase tracking-tight flex items-center gap-2">
                                <Briefcase size={20} /> Active Applications
                            </h2>
                        </div>
                        <div className="space-y-4">
                            {data.applications.length === 0 ? (
                                <div className="p-8 border-2 border-dashed border-border rounded-xl text-center text-muted-foreground">
                                    You haven't applied to any campaigns yet.
                                    <div className="mt-4">
                                        <Link href="/" className="tactile-btn text-xs px-4 py-2">FIND GIGS</Link>
                                    </div>
                                </div>
                            ) : (
                                data.applications.map((app: any) => (
                                    <div key={app._id} className="bg-card border-2 border-border rounded-xl p-4 flex items-center justify-between hover:shadow-lg transition-shadow">
                                        <div>
                                            <h3 className="font-bold text-base uppercase">{app.campaign?.title}</h3>
                                            <p className="text-xs text-muted-foreground font-mono mt-1">Applied: {new Date(app.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border
                                                ${app.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
                                                    app.status === 'ACCEPTED' ? 'bg-green-100 text-green-800 border-green-200' :
                                                        'bg-red-100 text-red-800 border-red-200'}`}>
                                                {app.status}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>
                )}

                {/* SHARED INBOX */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-black uppercase tracking-tight flex items-center gap-2">
                            <MessageSquare size={20} /> Inbox
                        </h2>
                    </div>
                    <div className="bg-card border-2 border-border rounded-xl overflow-hidden min-h-[200px]">
                        {data?.inbox && data.inbox.length > 0 ? (
                            data.inbox.map((msg: any) => (
                                <div key={msg._id} className="p-4 border-b border-border hover:bg-muted/30 cursor-pointer flex gap-4">
                                    <div className="w-10 h-10 bg-black rounded-full shrink-0 overflow-hidden">
                                        {msg.sender?.image && <img src={msg.sender.image} className="w-full h-full object-cover" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <span className="font-bold text-sm">{msg.sender?.name}</span>
                                            <span className="text-[10px] text-muted-foreground">{new Date(msg.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground truncate">{msg.content}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
                                <MessageSquare size={24} className="mb-2 opacity-20" />
                                <span className="text-xs font-bold uppercase">No messages</span>
                            </div>
                        )}
                    </div>
                </section>

            </main>
        </div>
    );
}
