"use client";

import { motion } from "framer-motion";
import { Heart, MessageSquare, Repeat } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";

interface FeedPostProps {
    id: string;
    type?: "social" | "campaign" | "work";
    author: {
        name: string;
        image?: string;
        role?: "head" | "vendor";
    };
    content: {
        text: string;
        image?: string; // URL
        video?: string; // URL
    };
    metrics: {
        likes: number;
        comments: number;
    };
}

export default function FeedPost({ id, type = "social", author, content, metrics }: FeedPostProps) {
    const [liked, setLiked] = useState(false);

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="tactile-card rounded-lg overflow-hidden mb-6 max-w-xl mx-auto"
        >
            {/* Header */}
            <div className="p-3 flex items-center justify-between bg-card text-card-foreground">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border-2 border-primary p-[2px]">
                        <div className="w-full h-full rounded-full bg-black relative overflow-hidden">
                            {/* Avatar Placeholder */}
                            {author.image ? (
                                <Image src={author.image} alt={author.name} fill className="object-cover" />
                            ) : (
                                <div className="w-full h-full bg-neutral-800" />
                            )}
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-sm tracking-wide text-primary">{author.name}</h3>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest">{author.role === 'vendor' ? 'Official Vendor' : 'Rave Head'}</p>
                    </div>
                </div>

                {type === "campaign" && (
                    <span className="bg-primary text-primary-foreground text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-primary">
                        Campaign
                    </span>
                )}
                {type === "work" && (
                    <span className="bg-muted text-muted-foreground text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-border">
                        Portfolio
                    </span>
                )}
            </div>

            {/* Media Content */}
            <div className="aspect-[4/3] w-full bg-black relative group cursor-pointer border-t-2 border-b-2 border-border">
                {content.video ? (
                    <video
                        src={content.video}
                        className="w-full h-full object-cover"
                        autoPlay
                        muted
                        loop
                        playsInline
                    />
                ) : content.image ? (
                    <Image src={content.image} alt="Post content" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-neutral-900">
                        <span className="text-neutral-500 font-mono text-xs">NO MEDIA</span>
                    </div>
                )}

                {/* Overlay Interactions */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    {/* Overlay Content if needed */}
                </div>
            </div>

            {/* Actions & Caption */}
            <div className="p-4 space-y-3 bg-card text-card-foreground">
                {/* Footer / Actions */}
                <div className="px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setLiked(!liked)} className="flex items-center gap-1.5 group">
                            <Heart size={20} className={clsx("group-hover:fill-black transition-colors", liked ? "fill-primary text-primary" : "text-foreground")} />
                            <span className="text-xs font-bold font-mono">{metrics.likes + (liked ? 1 : 0)}</span>
                        </button>
                        <button className="flex items-center gap-1.5 group">
                            <MessageSquare size={20} className="group-hover:text-black transition-colors" />
                            <span className="text-xs font-bold font-mono">{metrics.comments || 0}</span>
                        </button>
                        {type === 'campaign' && (
                            <Link href={`/create/post?repost=${id}&title=${encodeURIComponent(content.text.substring(0, 30))}...`} className="flex items-center gap-1.5 group hover:text-green-600 transition-colors">
                                <Repeat size={20} />
                                <span className="text-xs font-bold font-mono uppercase">Reshare</span>
                            </Link>
                        )}
                    </div>

                    {type === 'campaign' ? (
                        <Link href={`/campaign/${id}`} className="px-4 py-1.5 bg-black text-white text-xs font-black uppercase tracking-wider hover:bg-primary hover:text-black transition-colors">
                            APPLY
                        </Link>
                    ) : type === 'work' ? (
                        // "Collaborate" button only for Work
                        <Link href={`/proposal/${id}`} className="text-xs font-black uppercase tracking-wider hover:underline underline-offset-4 decoration-2">
                            Collaborate
                        </Link>
                    ) : null}
                </div>

                <div className="space-y-1">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                        <span className="font-bold text-foreground mr-2">{author.name}</span>
                        {content.text}
                    </p>
                </div>
            </div>
        </motion.article>
    );
}
