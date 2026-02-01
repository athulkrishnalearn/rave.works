"use client";

import { useParams } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, Clock, DollarSign, Globe, CheckCircle, Share2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function CampaignDetail() {
    const params = useParams();
    // In a real app, fetch data based on params.id

    return (
        <div className="min-h-screen bg-background pb-24 md:pl-20 md:pb-0">
            {/* Header / Video Section */}
            <div className="relative w-full h-64 md:h-96 bg-black">
                {/* Simulated Video Player */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white font-mono text-sm tracking-widest border border-white px-4 py-2">
                        CAMPAIGN BRIEF VIDEO
                    </div>
                </div>

                {/* Back Button */}
                <Link href="/" className="absolute top-4 left-4 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-colors">
                    <ArrowLeft size={20} />
                </Link>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-6 space-y-8">
                {/* Campaign Title & Meta */}
                <div className="space-y-4 border-b-2 border-border pb-6">
                    <div className="flex justify-between items-start gap-4">
                        <h1 className="text-3xl font-black uppercase tracking-tight leading-none">
                            Neon City: Cyberpunk 2077 Launch Event
                        </h1>
                        <button className="p-2 border border-border rounded-full hover:bg-muted transition-colors">
                            <Share2 size={20} />
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm font-bold uppercase tracking-wide">
                        <span className="flex items-center gap-1.5"><DollarSign size={16} /> $500 - $2,500</span>
                        <span className="flex items-center gap-1.5"><Clock size={16} /> 2 Weeks Left</span>
                        <span className="bg-primary text-primary-foreground px-2 py-0.5 rounded-sm">Creator</span>
                    </div>

                    {/* Vendor Mini-Profile */}
                    <div className="flex items-center gap-3 pt-2">
                        <div className="w-10 h-10 rounded-full border border-border bg-black relative overflow-hidden">
                            <Image src="https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=800&q=80" alt="Vendor" fill className="object-cover" />
                        </div>
                        <div>
                            <p className="font-bold leading-none">CD Projekt Red</p>
                            <p className="text-xs text-muted-foreground uppercase tracking-widest flex items-center gap-1">
                                Official Vendor <CheckCircle size={10} className="fill-black text-white" />
                            </p>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Left: Details */}
                    <div className="md:col-span-2 space-y-8">
                        <section>
                            <h2 className="text-lg font-bold uppercase mb-3">The Brief</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We are looking for cyber-aesthetic creators to promote the upcoming 'Neon City' expansion.
                                You will need to create a 30-60s vertical video showcasing the new district assets provided
                                in the drive link. Focus on the lighting and atmosphere.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-lg font-bold uppercase mb-3">Requirements</h2>
                            <ul className="space-y-3">
                                {["Must have >10k Followers", "Cyberpunk aesthetic", "High Quality Audio", "English or German"].map((req, i) => (
                                    <li key={i} className="flex items-start gap-3 p-3 border border-border rounded-lg bg-card">
                                        <AlertCircle size={20} className="shrink-0 mt-0.5" />
                                        <span className="text-sm font-medium">{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-lg font-bold uppercase mb-3">Assets</h2>
                            <div className="flex gap-4 overflow-x-auto pb-2">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-32 h-20 bg-muted border border-border rounded-md flex items-center justify-center shrink-0">
                                        <span className="text-xs font-mono">FILE_{i}.ZIP</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right: Actions & Similar */}
                    <div className="space-y-4 sticky top-24 h-fit">
                        <div className="bg-card border-2 border-border p-6 rounded-xl space-y-4 mb-8">
                            <div className="text-center">
                                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Total Budget</p>
                                <p className="text-3xl font-black">$50,000</p>
                            </div>

                            <Link href={`/application/${params.id}`} className="tactile-btn w-full text-lg py-3 rounded-lg hover:bg-black hover:text-white block text-center">
                                APPLY NOW
                            </Link>

                            <button className="w-full py-3 border border-border rounded-lg font-bold uppercase text-sm hover:bg-muted transition-colors">
                                Contact Vendor
                            </button>

                            <p className="text-[10px] text-center text-muted-foreground">
                                By applying you agree to RAVE terms of service.
                            </p>
                        </div>

                        {/* Similar Campaigns Section */}
                        <div className="space-y-4">
                            <h3 className="font-bold uppercase text-sm tracking-wider flex items-center gap-2">
                                Similar Campaigns <div className="h-[1px] bg-border flex-1"></div>
                            </h3>
                            {[1, 2].map(i => (
                                <div key={i} className="group cursor-pointer border-2 border-border rounded-lg overflow-hidden bg-card hover:border-black transition-colors">
                                    <div className="aspect-video bg-neutral-900 relative">
                                        <Image src={`https://images.unsplash.com/photo-${i === 1 ? '1535713875002-d1d0cf377fde' : '1550989460-0adf9ea622e2'}?w=400&q=80`} alt="Similar" fill className="object-cover" />
                                    </div>
                                    <div className="p-3">
                                        <h4 className="font-bold text-sm leading-tight mb-1 group-hover:underline">Cyber Week Promo</h4>
                                        <p className="text-xs text-muted-foreground">$200 - $1,000</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
