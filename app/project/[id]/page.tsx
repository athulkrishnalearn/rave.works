"use client";

import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { CheckCircle, DollarSign, Clock, Upload, Lock, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function ProjectPage() {
    const { token, user } = useAuth();
    const params = useParams();
    const [project, setProject] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!token) return;
        async function fetchProject() {
            try {
                const res = await fetch(`/api/project/${params.id}`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (data.project) setProject(data.project);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        }
        fetchProject();
    }, [token, params.id]);

    const handleAction = async (action: 'SUBMIT' | 'PAY') => {
        if (!confirm("Are you sure?")) return;
        try {
            const res = await fetch(`/api/project/${params.id}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    action,
                    payload: action === 'SUBMIT' ? { url: 'https://loom.com/share/demo', note: 'Final delivery attached.' } : {}
                })
            });
            if (res.ok) window.location.reload();
        } catch (e) { console.error(e); }
    };

    if (loading) return <div className="p-20 text-center animate-pulse">LOADING WORKSPACE...</div>;
    if (!project) return <div className="p-20 text-center">Project not found</div>;

    const isVendor = user?.id === project.vendor?._id;
    const isCreator = user?.id === project.creator?._id;

    return (
        <div className="min-h-screen bg-background text-foreground pb-20 md:pb-0 font-sans">
            <Sidebar />

            <main className="md:pl-20 max-w-4xl mx-auto pt-8 px-4">
                <div className="flex justify-between items-start mb-8 border-b border-border pb-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="bg-black text-white px-2 py-1 text-[10px] font-bold uppercase rounded">{project.status}</span>
                            <span className="bg-green-100 text-green-800 px-2 py-1 text-[10px] font-bold uppercase rounded border border-green-200">
                                {project.paymentStatus === 'RELEASED' ? 'PAID' : `Secure Hold: $${project.agreedAmount}`}
                            </span>
                        </div>
                        <h1 className="text-3xl font-black uppercase tracking-tighter italic">{project.campaign?.title}</h1>
                        <p className="text-muted-foreground mt-2 font-mono text-xs">
                            Vendor: <span className="text-black font-bold">{project.vendor?.name}</span> //
                            Creator: <span className="text-black font-bold">{project.creator?.name}</span>
                        </p>
                    </div>
                    {/* Actions */}
                    <div className="flex gap-2">
                        {isVendor && project.status === 'SUBMITTED' && project.paymentStatus !== 'RELEASED' && (
                            <button onClick={() => handleAction('PAY')} className="bg-green-600 text-white px-6 py-3 rounded-lg font-black uppercase shadow-lg hover:bg-green-700 transition-colors flex items-center gap-2">
                                <DollarSign size={18} /> Release Funds
                            </button>
                        )}
                        {isCreator && project.status === 'ACTIVE' && (
                            <button onClick={() => handleAction('SUBMIT')} className="bg-blue-600 text-white px-6 py-3 rounded-lg font-black uppercase shadow-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                                <Upload size={18} /> Submit Work
                            </button>
                        )}
                    </div>
                </div>

                {/* Progress Visual */}
                <div className="grid grid-cols-3 gap-4 mb-12">
                    {['ACTIVE', 'SUBMITTED', 'COMPLETED'].map((step, i) => {
                        const currentIdx = ['ACTIVE', 'SUBMITTED', 'COMPLETED'].indexOf(project.status);
                        const isDone = i <= currentIdx;
                        return (
                            <div key={step} className={`border-t-4 pt-4 ${isDone ? 'border-primary' : 'border-muted'}`}>
                                <h3 className={`font-bold uppercase text-sm ${isDone ? 'text-primary' : 'text-muted-foreground'}`}>{step}</h3>
                            </div>
                        )
                    })}
                </div>

                {/* Details */}
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-card border border-border rounded-xl p-6">
                        <h3 className="font-bold uppercase mb-4 flex items-center gap-2"><ShieldCheck size={18} /> Secure Workspace</h3>
                        <div className="space-y-4 text-sm">
                            <p>Funds are held securely by RAVE until the work is approved.</p>
                            <div className="bg-muted p-4 rounded-lg font-mono text-xs">
                                Transaction ID: #RAVE-{project._id.substring(0, 8).toUpperCase()}
                            </div>
                        </div>
                    </div>

                    <div className="bg-card border border-border rounded-xl p-6">
                        <h3 className="font-bold uppercase mb-4 flex items-center gap-2"><Clock size={18} /> Activity Log</h3>
                        <div className="space-y-4">
                            {project.submissionUrl && (
                                <div className="flex items-start gap-4 p-4 bg-green-50/50 border border-green-100 rounded-lg">
                                    <CheckCircle size={20} className="text-green-600 mt-1" />
                                    <div>
                                        <p className="font-bold text-sm">Work Submitted</p>
                                        <a href={project.submissionUrl} target="_blank" className="text-xs underline text-blue-600">View Deliverables</a>
                                        <p className="text-xs text-muted-foreground mt-1">"{project.submissionNote}"</p>
                                    </div>
                                </div>
                            )}
                            {project.paymentStatus === 'RELEASED' && (
                                <div className="flex items-start gap-4 p-4 bg-yellow-50/50 border border-yellow-100 rounded-lg">
                                    <DollarSign size={20} className="text-yellow-600 mt-1" />
                                    <div>
                                        <p className="font-bold text-sm">Payment Released</p>
                                        <p className="text-xs text-muted-foreground">The funds have been transferred to the creator.</p>
                                    </div>
                                </div>
                            )}
                            {!project.submissionUrl && <p className="text-sm text-muted-foreground">No submissions yet.</p>}
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
}
