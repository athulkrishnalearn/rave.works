"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Check, X, ShieldAlert, Building2, User } from 'lucide-react';

export default function AdminDashboard() {
    const { user, isLoading: authLoading } = useAuth();
    const router = useRouter();
    const [pendingUsers, setPendingUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!authLoading) {
            // In real app, check if user.role === 'admin'
            // For now, we might not have admin login flow fully mocked, so we'll just show the page.
            fetchPendingUsers();
        }
    }, [authLoading, user]);

    const fetchPendingUsers = async () => {
        try {
            const res = await fetch('/api/admin/verification');
            const data = await res.json();
            if (res.ok) {
                setPendingUsers(data.users || []);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleVerification = async (userId: string, status: 'verified' | 'rejected') => {
        try {
            const res = await fetch('/api/admin/verification', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, status })
            });
            if (res.ok) {
                // Refresh list
                fetchPendingUsers();
            }
        } catch (error) {
            alert('Error updating status');
        }
    };

    if (loading || authLoading) return <div className="p-10 font-mono text-center">LOADING DATA MESH...</div>;

    return (
        <div className="min-h-screen bg-background p-8 md:pl-24">
            <h1 className="text-4xl font-black uppercase tracking-tighter mb-8 flex items-center gap-4">
                <ShieldAlert className="text-red-500" size={40} />
                Admin Console
            </h1>

            <div className="grid gap-6">
                <section>
                    <h2 className="text-xl font-bold uppercase mb-4 border-b-2 border-border pb-2">Pending Verifications ({pendingUsers.length})</h2>

                    {pendingUsers.length === 0 ? (
                        <div className="p-8 border-2 border-dashed border-border rounded-xl text-center text-muted-foreground uppercase font-bold">
                            All Clean. No pending verifications.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                            {pendingUsers.map((u) => (
                                <div key={u._id} className="bg-card border-2 border-border rounded-xl p-6 flex flex-col md:flex-row gap-6 shadow-md">
                                    <div className="flex-1 space-y-3">
                                        <div className="flex items-center gap-2">
                                            <span className={`px-2 py-0.5 text-[10px] font-black uppercase rounded text-white ${u.role === 'og_vendor' ? 'bg-blue-600' : 'bg-pink-600'}`}>
                                                {u.role === 'og_vendor' ? 'VENDOR' : 'RAVE HEAD'}
                                            </span>
                                            {u.vendorType === 'company' && <span className="bg-zinc-800 text-white px-2 py-0.5 text-[10px] font-black uppercase rounded flex items-center gap-1"><Building2 size={10} /> Company</span>}
                                        </div>

                                        <div>
                                            <h3 className="text-xl font-black uppercase">{u.name}</h3>
                                            <p className="text-sm font-mono text-muted-foreground">{u.email}</p>
                                        </div>

                                        <div className="bg-muted p-3 rounded-lg text-xs font-mono space-y-1">
                                            <div className="flex justify-between"><span>Submitted:</span> <span>{new Date(u.createdAt).toLocaleDateString()}</span></div>
                                            <div className="flex justify-between"><span>ID Document:</span> <a href={u.idDocument} target="_blank" className="underline text-blue-500 truncate max-w-[150px]">{u.idDocument}</a></div>
                                            {u.companyRegistration && (
                                                <div className="flex justify-between"><span>Company Reg:</span> <a href={u.companyRegistration} target="_blank" className="underline text-blue-500 truncate max-w-[150px]">{u.companyRegistration}</a></div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex md:flex-col gap-2 justify-center border-t md:border-t-0 md:border-l border-border pt-4 md:pt-0 md:pl-6">
                                        <button
                                            onClick={() => handleVerification(u._id, 'verified')}
                                            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-green-500 text-black font-black uppercase text-xs rounded-lg hover:bg-green-400 transition-colors"
                                        >
                                            <Check size={16} /> Approve
                                        </button>
                                        <button
                                            onClick={() => handleVerification(u._id, 'rejected')}
                                            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-red-500 text-white font-black uppercase text-xs rounded-lg hover:bg-red-600 transition-colors"
                                        >
                                            <X size={16} /> Reject
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
