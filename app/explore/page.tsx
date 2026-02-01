"use client";
import { Search, ArrowUpRight, Filter } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ExplorePage() {
    return (
        <div className="min-h-screen pb-24 md:pl-20 md:pb-0 pt-4 px-4 w-full max-w-6xl mx-auto">
            {/* Header / Search */}
            <div className="sticky top-4 z-40 mb-8">
                <div className="relative bg-background">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <Search className="text-muted-foreground" size={20} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search Campaigns, Talent, or Vibes..."
                        className="w-full pl-12 pr-12 py-4 bg-background border-2 border-border text-foreground placeholder:text-muted-foreground rounded-full outline-none focus:border-black transition-colors font-bold text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:translate-y-[2px] focus:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    />
                    <div className="absolute inset-y-0 right-4 flex items-center">
                        <button className="p-2 hover:bg-muted rounded-full">
                            <Filter size={20} />
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex gap-3 overflow-x-auto mt-4 pb-2 no-scrollbar">
                    {["Trending", "Campaigns", "3D Art", "Video Config", "Music", "Techno"].map((tag, i) => (
                        <button key={i} className={`px-4 py-2 rounded-full border border-border text-sm font-bold uppercase transition-all whitespace-nowrap ${i === 0 ? 'bg-black text-white' : 'bg-card hover:bg-border'}`}>
                            {tag}
                        </button>
                    ))}
                </div>
            </div>

            {/* Discovery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {/* Large Featured Card */}
                <div className="col-span-1 sm:col-span-2 md:col-span-2 row-span-2 relative group overflow-hidden rounded-xl border-2 border-border bg-black">
                    <Image
                        src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=800&q=80"
                        alt="Featured"
                        fill
                        className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 p-6 flex flex-col justify-end">
                        <span className="bg-white text-black text-xs font-black px-2 py-1 uppercase w-fit mb-2">Editor's Pick</span>
                        <h3 className="text-3xl font-black text-white uppercase leading-none mb-1">Neon Runner 2049</h3>
                        <div className="flex items-center gap-2 text-white/80 font-mono text-sm">
                            <span>Top Rated Creator</span>
                            <ArrowUpRight size={16} />
                        </div>
                    </div>
                </div>

                {/* Standard Cards */}
                {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div key={item} className="aspect-square relative group overflow-hidden rounded-xl border-2 border-border bg-card">
                        <Image
                            src={`https://images.unsplash.com/photo-${1500000000000 + item * 100000}?w=500&q=80`}
                            alt="Item"
                            fill
                            className="object-cover group-hover:contrast-125 transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button className="tactile-btn text-xs scale-90">View</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
