"use client";

import { MapPin, Link as LinkIcon, Calendar, Briefcase, Settings, Plus, DollarSign } from 'lucide-react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function ProfilePage() {
    const params = useParams();
    const username = params.username as string;
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const { user: currentUser } = useAuth(); // Logged in user

    useEffect(() => {
        async function fetchProfile() {
            try {
                const res = await fetch(`/api/users/${username}`);
                const data = await res.json();
                if (data.user) setProfile(data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        }
        fetchProfile();
    }, [username]);

    if (loading) return <div className="min-h-screen pt-20 text-center animate-pulse font-black uppercase tracking-widest">Loading Profile...</div>;
    if (!profile) return <div className="min-h-screen pt-20 text-center font-black uppercase tracking-widest text-red-500">User Not Found</div>;

    const { user, campaigns } = profile;
    const isVendor = user.role === 'og_vendor';
    const isOwnProfile = currentUser?.id === user._id;

    return (
        <div className="min-h-screen bg-background pb-24 md:pl-20 md:pb-0 pt-4 px-4 max-w-5xl mx-auto">
            {/* Profile Header */}
            <div className="bg-card border-2 border-border rounded-xl p-0 mb-8 relative overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                {/* Cover Image */}
                <div className="h-40 bg-zinc-900 border-b-2 border-border relative">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                </div>

                <div className="px-6 pb-6 relative flex flex-col md:flex-row gap-6 items-start md:items-end -mt-16">
                    {/* Avatar */}
                    <div className="w-32 h-32 rounded-xl border-4 border-black bg-zinc-800 relative z-10 overflow-hidden shadow-lg">
                        {user.image ? (
                            <Image src={user.image} alt="Profile" fill className="object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-4xl font-black text-zinc-700 bg-zinc-200">
                                {user.name[0]}
                            </div>
                        )}
                    </div>

                    <div className="flex-1 space-y-1 pb-1 pt-2 md:pt-0">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`px-2 py-0.5 text-[10px] font-black uppercase rounded text-white ${isVendor ? 'bg-blue-600' : 'bg-pink-600'}`}>
                                    {isVendor ? 'VENDOR' : 'RAVE HEAD'}
                                </span>
                                {user.verified && (
                                    <span className="bg-green-500 text-black px-1.5 py-0.5 text-[10px] font-black uppercase rounded">
                                        VERIFIED
                                    </span>
                                )}
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic leading-none">
                                {isVendor ? user.brandName : user.name}
                            </h1>
                            <p className="text-lg text-muted-foreground font-mono uppercase tracking-wide">
                                {isVendor ? "Official Brand Account" : (user.interests?.join(" // ") || "Creative")}
                            </p>
                        </div>
                    </div>

                    <div className="w-full md:w-auto flex gap-2">
                        {isOwnProfile ? (
                            <Link href="/settings" className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 border-2 border-border rounded-lg hover:bg-black hover:text-white font-bold uppercase text-xs tracking-wider transition-colors">
                                <Settings size={16} /> Edit
                            </Link>
                        ) : (
                            <button className="flex-1 md:flex-none tactile-btn px-8 text-xs">
                                {isVendor ? "CONTACT TEAM" : "CONNECT"}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="md:col-span-2 space-y-8">
                    {/* Bio / About */}
                    <section className="bg-card border-2 border-border rounded-xl p-8">
                        <h2 className="text-2xl font-black uppercase tracking-tighter italic mb-6 flex items-center gap-2">
                            BIO_DATA <div className="h-1 flex-1 bg-black"></div>
                        </h2>
                        <p className="leading-relaxed text-muted-foreground font-medium text-lg">
                            {user.description || "No bio available."}
                        </p>
                    </section>

                    {/* Content: Works or Campaigns */}
                    <section>
                        <h2 className="text-2xl font-black uppercase tracking-tighter italic mb-6 flex items-center gap-2">
                            {isVendor ? "ACTIVE_CAMPAIGNS" : "PORTFOLIO"} <div className="h-1 flex-1 bg-black"></div>
                        </h2>

                        {isVendor ? (
                            <div className="space-y-4">
                                {campaigns?.length > 0 ? campaigns.map((c: any) => (
                                    <Link href={`/campaign/${c._id}`} key={c._id} className="block group">
                                        <div className="border-2 border-border rounded-xl p-5 flex gap-5 hover:border-black transition-all bg-card hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                            <div className="w-20 h-20 bg-black relative shrink-0 rounded-lg overflow-hidden">
                                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500"></div>
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start">
                                                    <h3 className="text-xl font-black uppercase leading-none mb-2 group-hover:underline">{c.title}</h3>
                                                    <span className="bg-black text-white text-[10px] font-bold px-2 py-1 rounded-sm">OPEN</span>
                                                </div>
                                                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{c.description}</p>
                                                <div className="flex gap-4 text-xs font-bold uppercase text-black">
                                                    <span className="flex items-center gap-1"><Briefcase size={12} /> {c.type}</span>
                                                    <span className="flex items-center gap-1 text-green-700 bg-green-100 px-1 rounded"><DollarSign size={12} /> ${c.payAmount}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                )) : <p className="text-muted-foreground italic">No active campaigns.</p>}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {user.portfolio?.length > 0 ? user.portfolio.map((url: string, i: number) => (
                                    <div key={i} className="tactile-card group cursor-pointer rounded-lg overflow-hidden aspect-video relative bg-black">
                                        {/* Placeholder for portfolio items since we store strings currently */}
                                        <div className="absolute inset-0 flex items-center justify-center text-white font-mono text-xs opacity-50">{url}</div>
                                    </div>
                                )) : <div className="col-span-2 border-2 border-dashed border-border rounded-xl p-12 text-center text-muted-foreground uppercase font-bold tracking-widest text-xs">No Works Uploaded</div>}
                            </div>
                        )}
                    </section>
                </div>

                {/* Sidebar Stats */}
                <div className="space-y-6">
                    <div className="bg-card border-2 border-border rounded-xl p-6">
                        <h3 className="font-black uppercase tracking-wider mb-4 text-sm">STATS_OVW</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm font-bold border-b border-border pb-2">
                                <span className="text-muted-foreground uppercase text-xs">Email</span>
                                <span className="font-mono">{user.email}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm font-bold border-b border-border pb-2">
                                <span className="text-muted-foreground uppercase text-xs">Joined</span>
                                <span className="font-mono">{new Date(user.createdAt).toLocaleDateString()}</span>
                            </div>
                            {user.rating > 0 && (
                                <div className="flex justify-between items-center text-sm font-bold">
                                    <span className="text-muted-foreground uppercase text-xs">Rating</span>
                                    <span className="font-mono">{user.rating} / 5.0</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {!isVendor && user.skills?.length > 0 && (
                        <div className="bg-card border-2 border-border rounded-xl p-6">
                            <h3 className="font-black uppercase tracking-wider mb-4 text-sm">SKILL_MATRIX</h3>
                            <div className="flex flex-wrap gap-2">
                                {user.skills.map((skill: string) => (
                                    <span key={skill} className="px-3 py-1.5 border-2 border-black bg-black text-white rounded-lg text-xs font-bold uppercase cursor-default hover:bg-white hover:text-black transition-colors">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
