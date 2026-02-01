"use client";

import { useState, useEffect, Suspense } from 'react';
import { ArrowLeft, Upload, CheckCircle, Repeat } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';

function CreatePostForm() {
    const [submitted, setSubmitted] = useState(false);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const { token, user } = useAuth();
    const router = useRouter();

    // Simple check (ideally this should be robust syncing with backend, but good for UI feedback)
    if (user && (user as any).verificationStatus !== 'verified' && (user as any).verificationStatus !== undefined) {
        // If the user object in context doesn't have verificationStatus yet, we might need to refresh it.
        // Assuming AuthContext updates user object on login.
    }
    const searchParams = useSearchParams();

    const repostId = searchParams.get('repost');
    const repostTitle = searchParams.get('title');

    useEffect(() => {
        if (repostId && repostTitle) {
            setTitle(`Reposting: ${repostTitle}`);
        }
    }, [repostId, repostTitle]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!token) {
            alert("Please login first.");
            router.push('/login');
            return;
        }

        try {
            const res = await fetch('/api/works', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    title,
                    description,
                    mediaUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
                    type: "VISUAL",
                    resharedCampaign: repostId || undefined
                })
            });

            if (res.ok) {
                setSubmitted(true);
            } else {
                const data = await res.json();
                alert(data.error || "Failed to post.");
            }
        } catch (error) {
            console.error("Post error", error);
        }
    };

    if (user && (user as any).verificationStatus === 'pending') {
        return (
            <div className="bg-card border-2 border-border border-dashed rounded-xl p-8 text-center">
                <div className="w-16 h-16 bg-yellow-400 text-black rounded-full flex items-center justify-center mb-4 mx-auto">
                    <CheckCircle size={32} />
                </div>
                <h1 className="text-2xl font-black uppercase mb-2">Verification Pending</h1>
                <p className="text-muted-foreground mb-8">You can't post until an Admin verifies your ID.</p>
                <Link href="/" className="tactile-btn px-8">Return Home</Link>
            </div>
        )
    }

    if (submitted) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
                <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={32} />
                </div>
                <h1 className="text-2xl font-black uppercase mb-2">Work Posted</h1>
                <p className="text-muted-foreground mb-8">Your masterpiece is now live on the grid.</p>
                <Link href="/" className="tactile-btn px-8">
                    Back to Feed
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-card border-2 border-border rounded-xl p-6 md:p-8">
            <h1 className="text-2xl font-black uppercase tracking-tight mb-8">
                {repostId ? 'Reshare Campaign' : 'Post Work'}
            </h1>

            <form className="space-y-6" onSubmit={handleSubmit}>

                {/* File Upload Simulation OR Repost Banner */}
                {repostId ? (
                    <div className="bg-muted/50 border-2 border-dashed border-black/20 rounded-lg p-6 flex flex-col items-center justify-center text-center">
                        <Repeat size={32} className="mb-2 text-primary" />
                        <p className="font-bold uppercase text-sm">Resharing Campaign</p>
                        <p className="text-xs text-muted-foreground mt-1 font-mono">{repostTitle}</p>
                    </div>
                ) : (
                    <div className="border-2 border-dashed border-border rounded-lg aspect-video flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors cursor-pointer group">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Upload size={24} />
                        </div>
                        <p className="font-bold text-sm uppercase">Drop your visual/audio here</p>
                        <p className="text-xs text-muted-foreground mt-1">MP4, PNG, JPG, WAV (Max 50MB)</p>
                    </div>
                )}

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        className="w-full bg-background border-2 border-border rounded-lg p-3 font-mono text-sm focus:border-black outline-none transition-colors"
                        placeholder="e.g. Acid Rain Visuals 2024"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider">Caption</label>
                    <textarea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        className="w-full bg-background border-2 border-border rounded-lg p-3 min-h-[100px] font-mono text-sm focus:border-black outline-none transition-colors resize-none"
                        placeholder={repostId ? "Add your thoughts on this campaign..." : "Tell the story behind this piece..."}
                        required
                    />
                </div>

                <button type="submit" className="tactile-btn w-full py-4 text-base mt-4">
                    {repostId ? 'SHARE TO GRID' : 'PUBLISH TO GRID'}
                </button>

            </form>
        </div>
    );
}

export default function CreatePostPage() {
    return (
        <div className="min-h-screen pb-24 md:pl-20 md:pb-0 pt-8 px-4 max-w-2xl mx-auto">
            <Link href="/create" className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-6 hover:text-black transition-colors">
                <ArrowLeft size={16} /> Back
            </Link>
            <Suspense fallback={<div>Loading...</div>}>
                <CreatePostForm />
            </Suspense>
        </div>
    );
}
