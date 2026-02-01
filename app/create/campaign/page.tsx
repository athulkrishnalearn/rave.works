"use client";

import { ArrowLeft, CheckCircle, Plus } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function CreateCampaignPage() {
    const [submitted, setSubmitted] = useState(false);
    const { user, token } = useAuth(); // Assuming useAuth exposes user
    const [loading, setLoading] = useState(false);

    // Form State
    const [title, setTitle] = useState('');
    const [roleCat, setRoleCat] = useState('3D Design');
    const [desc, setDesc] = useState('');
    const [pay, setPay] = useState('');

    if (submitted) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
                <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={32} />
                </div>
                <h1 className="text-2xl font-black uppercase mb-2">Campaign Live</h1>
                <p className="text-muted-foreground mb-8">Rave Heads can now apply to your brief.</p>
                <Link href="/" className="tactile-btn px-8">
                    Return Home
                </Link>
            </div>
        );
    }

    if (user && (user as any).verificationStatus === 'pending') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
                <div className="w-16 h-16 bg-yellow-400 text-black rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={32} />
                </div>
                <h1 className="text-2xl font-black uppercase mb-2">Verification Pending</h1>
                <p className="text-muted-foreground mb-8">Your brand needs to be verified before launching campaigns.</p>
                <Link href="/" className="tactile-btn px-8">Return Home</Link>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/campaign', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    title,
                    description: desc,
                    payAmount: pay,
                    requirements: [roleCat], // Simplified for now
                    type: 'CREATOR'
                })
            });

            if (res.ok) {
                setSubmitted(true);
            } else {
                const data = await res.json();
                alert(data.error || 'Failed to create campaign');
            }
        } catch (error) {
            console.error(error);
            alert('Error creating campaign');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pb-24 md:pl-20 md:pb-0 pt-8 px-4 max-w-2xl mx-auto">
            <Link href="/create" className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-6 hover:text-black transition-colors">
                <ArrowLeft size={16} /> Back
            </Link>

            <div className="bg-card border-2 border-border rounded-xl p-6 md:p-8">
                <h1 className="text-2xl font-black uppercase tracking-tight mb-2">New Campaign Brief</h1>
                <p className="text-muted-foreground mb-8">Define your project and find the perfect creative.</p>

                <form className="space-y-6" onSubmit={handleSubmit}>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider">Campaign Title</label>
                        <input
                            type="text"
                            value={title} onChange={e => setTitle(e.target.value)}
                            className="w-full bg-background border-2 border-border rounded-lg p-3 font-bold text-lg focus:border-black outline-none"
                            placeholder="e.g. Neon City Launch Visuals"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider">Role Category</label>
                        <select
                            value={roleCat} onChange={e => setRoleCat(e.target.value)}
                            className="w-full bg-background border-2 border-border rounded-lg p-3 text-sm focus:border-black outline-none">
                            <option>3D Design</option>
                            <option>VFX / Motion</option>
                            <option>Graphic Design</option>
                            <option>Video Editing</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider">Description & Requirements</label>
                        <textarea
                            value={desc} onChange={e => setDesc(e.target.value)}
                            className="w-full bg-background border-2 border-border rounded-lg p-3 min-h-[150px] text-sm resize-none focus:border-black outline-none"
                            placeholder="Describe the aesthetic, deliverables, and timeline..."
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider">Budget Range</label>
                            <input
                                type="text"
                                value={pay} onChange={e => setPay(e.target.value)}
                                className="w-full bg-background border-2 border-border rounded-lg p-3 text-sm font-mono focus:border-black outline-none"
                                placeholder="$1000"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider">Deadline</label>
                            <input
                                type="date"
                                className="w-full bg-background border-2 border-border rounded-lg p-3 text-sm focus:border-black outline-none"
                            />
                        </div>
                    </div>

                    <button type="submit" disabled={loading} className="tactile-btn w-full py-4 text-base mt-4">
                        {loading ? 'PUBLISHING...' : 'PUBLISH CAMPAIGN'}
                    </button>

                </form>
            </div>
        </div>
    );
}
