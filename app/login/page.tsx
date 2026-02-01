"use client";

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Login failed');
            }

            login(data.token, data.user);
            router.push('/');
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-background">
            <div className="bg-card border-2 border-border rounded-xl p-8 w-full max-w-md shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center">
                        <Lock size={32} />
                    </div>
                </div>
                <h1 className="text-2xl font-black uppercase text-center mb-2">Access Portal</h1>
                <p className="text-center text-muted-foreground mb-8">Enter your credentials to enter the grid.</p>

                {error && (
                    <div className="bg-destructive/10 text-destructive text-sm font-bold p-3 rounded-lg mb-4 text-center border border-destructive">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-background border-2 border-border rounded-lg p-3 font-mono text-sm focus:border-black outline-none"
                            placeholder="user@rave.com"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-background border-2 border-border rounded-lg p-3 font-mono text-sm focus:border-black outline-none"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button type="submit" className="tactile-btn w-full py-4 text-base mt-4">
                        AUTHENTICATE
                    </button>
                    <p className="text-center text-xs text-muted-foreground mt-4">
                        New here? <Link href="/signup" className="underline text-black font-bold">Join the RAVE</Link>
                    </p>
                </form>

                <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
                    <p>Test Accounts:</p>
                    <p className="font-mono mt-1">vendor@rave.com / password</p>
                    <p className="font-mono">head@rave.com / password</p>
                </div>
            </div>
        </div>
    );
}
