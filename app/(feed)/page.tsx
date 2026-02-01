"use client";

import FeedPost from "@/components/FeedPost";
import Sidebar from "@/components/Sidebar";
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Home() {
    const [feedItems, setFeedItems] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchFeed() {
            try {
                const res = await fetch('/api/feed');
                const data = await res.json();
                if (data.feed) {
                    setFeedItems(data.feed);
                }
            } catch (error) {
                console.error("Failed to fetch feed", error);
            } finally {
                setLoading(false);
            }
        }
        fetchFeed();
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground pb-20 md:pb-0 font-sans selection:bg-primary selection:text-primary-foreground">
            <Sidebar />

            <main className="md:pl-20 max-w-2xl mx-auto pt-8 px-4">
                {/* Header / Logo */}
                <div className="flex items-center justify-between mb-8 sticky top-0 bg-background/80 backdrop-blur-md z-10 py-4 border-b border-border">
                    <h1 className="text-4xl font-black tracking-tighter italic">RAVE</h1>
                    <Link href="/create" className="tactile-btn text-xs font-bold px-4 py-2 hover:bg-black hover:text-white transition-colors">
                        + CREATE
                    </Link>
                </div>

                {/* Feed Stream */}
                <div className="space-y-8">
                    {loading ? (
                        <div className="text-center py-20 text-muted-foreground animate-pulse">LOADING THE GRID...</div>
                    ) : feedItems.length === 0 ? (
                        <div className="text-center py-20 text-muted-foreground">No posts yet. Be the first.</div>
                    ) : (
                        feedItems.map((item) => (
                            <FeedPost
                                key={item._id}
                                id={item._id}
                                type={item.type === 'campaign' ? 'campaign' : 'work'}
                                author={{
                                    name: item.author?.name || 'Unknown',
                                    image: item.author?.image,
                                    role: item.author?.role === 'og_vendor' ? 'vendor' : 'head'
                                }}
                                content={{
                                    text: item.description || item.content?.text || '',
                                    image: item.mediaUrl, // Work media
                                    video: item.content?.video
                                }}
                                metrics={{
                                    likes: item.likes || 0,
                                    comments: 0 // Placeholder for now
                                }}
                            />
                        ))
                    )}
                </div>
            </main>
        </div>
    );
}
