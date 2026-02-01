
"use client";

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Sparkles, Briefcase, User, Mail, Lock, Music2, Paintbrush, Video, Mic, DollarSign, Camera, Code, Upload, FileText, Building2 } from 'lucide-react';
import Link from 'next/link';

export default function SignupPage() {
    const [step, setStep] = useState(1);
    const [role, setRole] = useState<'rave_head' | 'og_vendor'>('rave_head');
    const [loading, setLoading] = useState(false);

    // Form Data
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Head Data
    const [interests, setInterests] = useState<string[]>([]);
    const [skills, setSkills] = useState<string[]>([]);
    const [skillInput, setSkillInput] = useState('');

    // Vendor Data
    const [brandName, setBrandName] = useState('');
    const [description, setDescription] = useState('');
    const [vendorType, setVendorType] = useState<'individual' | 'company'>('individual');

    // Verification Data
    const [idFile, setIdFile] = useState<string | null>(null); // storing fake URL or name
    const [companyFile, setCompanyFile] = useState<string | null>(null);

    const { login } = useAuth();
    const router = useRouter();

    const INTEREST_OPTIONS = [
        { id: 'creator', label: 'Creator', icon: Paintbrush },
        { id: 'freelancer', label: 'Freelancer', icon: Code },
        { id: 'editor', label: 'Editor', icon: Video },
        { id: 'sales_agent', label: 'Sales Agent', icon: DollarSign },
        { id: 'musician', label: 'Musician', icon: Music2 },
        { id: 'model', label: 'Model', icon: Camera },
    ];

    const toggleInterest = (id: string) => {
        if (interests.includes(id)) {
            setInterests(interests.filter(i => i !== id));
        } else {
            setInterests([...interests, id]);
        }
    };

    const addSkill = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && skillInput.trim()) {
            e.preventDefault();
            if (!skills.includes(skillInput.trim())) {
                setSkills([...skills, skillInput.trim()]);
            }
            setSkillInput('');
        }
    };

    const removeSkill = (skill: string) => {
        setSkills(skills.filter(s => s !== skill));
    };

    // Simulate File Upload
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, setFile: (s: string) => void) => {
        const file = e.target.files?.[0];
        if (file) {
            // In a real app, upload to S3/Cloudinary here.
            // For now, we simulate a URL.
            setFile(`https://fake-storage.com/${file.name}`);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Basic Validation
        if (!idFile) {
            alert("ID Verification Document is required to join the RAVE.");
            setLoading(false);
            return;
        }

        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    role,
                    idDocument: idFile,
                    vendorType: role === 'og_vendor' ? vendorType : undefined,
                    companyRegistration: role === 'og_vendor' && vendorType === 'company' ? companyFile : undefined,
                    interests: role === 'rave_head' ? interests : undefined,
                    skills: role === 'rave_head' ? skills : undefined,
                    brandName: role === 'og_vendor' ? brandName : undefined,
                    description: role === 'og_vendor' ? description : undefined
                }),
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Signup failed');

            login(data.token, data.user);
            router.push('/dashboard'); // Redirect to dashboard to see verification status

        } catch (err: any) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="bg-card border-2 border-border rounded-xl w-full max-w-2xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">

                {/* Header Steps */}
                <div className="flex border-b-2 border-border">
                    <div className={`flex-1 p-4 text-center font-bold uppercase text-xs tracking-wider ${step === 1 ? 'bg-black text-white' : 'bg-muted text-muted-foreground'}`}>
                        1. Select Role
                    </div>
                    <div className={`flex-1 p-4 text-center font-bold uppercase text-xs tracking-wider ${step === 2 ? 'bg-black text-white' : 'bg-muted text-muted-foreground'}`}>
                        2. Verification & Details
                    </div>
                </div>

                <div className="p-8">
                    {step === 1 && (
                        <div className="space-y-6">
                            <h2 className="text-3xl font-black uppercase text-center italic tracking-tighter">Choose Your Path</h2>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div
                                    onClick={() => setRole('rave_head')}
                                    className={`cursor-pointer border-2 rounded-xl p-6 transition-all hover:-translate-y-1 hover:shadow-lg ${role === 'rave_head' ? 'border-primary bg-primary/5 shadow-md' : 'border-border hover:border-black'}`}
                                >
                                    <div className="bg-black text-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                                        <Sparkles size={24} />
                                    </div>
                                    <h3 className="text-xl font-black uppercase mb-1">Rave Head</h3>
                                    <p className="text-sm text-muted-foreground">Creatives, Freelancers, Editors. Join the grid to find work and collaborate.</p>
                                </div>

                                <div
                                    onClick={() => setRole('og_vendor')}
                                    className={`cursor-pointer border-2 rounded-xl p-6 transition-all hover:-translate-y-1 hover:shadow-lg ${role === 'og_vendor' ? 'border-primary bg-primary/5 shadow-md' : 'border-border hover:border-black'}`}
                                >
                                    <div className="bg-white border-2 border-black text-black w-12 h-12 rounded-full flex items-center justify-center mb-4">
                                        <Briefcase size={24} />
                                    </div>
                                    <h3 className="text-xl font-black uppercase mb-1">OG Vendor</h3>
                                    <p className="text-sm text-muted-foreground">Brands, Agencies, Labels. Hire talent and launch campaigns.</p>
                                </div>
                            </div>

                            <button onClick={() => setStep(2)} className="tactile-btn w-full py-4 text-lg mt-4">
                                CONTINUE
                            </button>

                            <p className="text-center text-xs text-muted-foreground">
                                Already have an account? <Link href="/login" className="underline text-black font-bold">Login</Link>
                            </p>
                        </div>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="flex items-center gap-2 mb-6">
                                <button type="button" onClick={() => setStep(1)} className="text-xs font-bold uppercase underline">Back</button>
                                <h2 className="text-2xl font-black uppercase italic tracking-tighter">
                                    {role === 'rave_head' ? 'Create Profile' : 'Brand Setup'}
                                </h2>
                            </div>

                            {/* Common Fields */}
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3 text-muted-foreground" size={16} />
                                        <input className="w-full pl-10 bg-background border-2 border-border rounded-lg p-2.5 font-mono text-sm focus:border-black outline-none"
                                            value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" required />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase">Email</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 text-muted-foreground" size={16} />
                                        <input className="w-full pl-10 bg-background border-2 border-border rounded-lg p-2.5 font-mono text-sm focus:border-black outline-none"
                                            value={email} onChange={e => setEmail(e.target.value)} placeholder="email@rave.com" type="email" required />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-3 text-muted-foreground" size={16} />
                                    <input className="w-full pl-10 bg-background border-2 border-border rounded-lg p-2.5 font-mono text-sm focus:border-black outline-none"
                                        value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" type="password" required />
                                </div>
                            </div>

                            {/* Verification Section */}
                            <div className="p-4 bg-muted/30 border-2 border-dashed border-border rounded-xl space-y-4">
                                <h3 className="text-sm font-black uppercase flex items-center gap-2">
                                    <Lock size={14} /> ID Verification (Required)
                                </h3>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase">Upload Government ID</label>
                                    <div className="flex items-center gap-2">
                                        <label className="flex-1 cursor-pointer bg-background border-2 border-border border-dashed hover:border-black rounded-lg p-3 flex items-center justify-center gap-2 text-sm text-muted-foreground transition-colors">
                                            <Upload size={16} />
                                            {idFile ? 'ID Document Uploaded' : 'Click to Upload ID'}
                                            <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, setIdFile)} accept="image/*,.pdf" />
                                        </label>
                                        {idFile && <div className="text-green-600 font-bold text-xs">✓ Ready</div>}
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">Passport, Driver's License, or National ID. (Mock Upload)</p>
                                </div>
                            </div>

                            {/* Role Specifics */}
                            {role === 'rave_head' ? (
                                <>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase">Interests / Role</label>
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                            {INTEREST_OPTIONS.map((opt) => (
                                                <div
                                                    key={opt.id}
                                                    onClick={() => toggleInterest(opt.id)}
                                                    className={`cursor-pointer px-3 py-2 rounded-lg border-2 flex items-center gap-2 text-xs font-bold uppercase transition-colors ${interests.includes(opt.id) ? 'bg-black text-white border-black' : 'bg-background border-border hover:border-black'}`}
                                                >
                                                    <opt.icon size={14} />
                                                    {opt.label}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase">Top Skills (Press Enter)</label>
                                        <input
                                            className="w-full bg-background border-2 border-border rounded-lg p-2.5 font-mono text-sm focus:border-black outline-none"
                                            value={skillInput}
                                            onChange={e => setSkillInput(e.target.value)}
                                            onKeyDown={addSkill}
                                            placeholder="e.g. Photoshop, React, Copywriting"
                                        />
                                        <div className="flex flex-wrap gap-2">
                                            {skills.map(skill => (
                                                <span key={skill} className="bg-muted px-2 py-1 rounded-md text-xs font-mono flex items-center gap-1 border border-border">
                                                    {skill}
                                                    <button type="button" onClick={() => removeSkill(skill)} className="hover:text-red-500">×</button>
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="p-4 bg-muted/30 border-2 border-border rounded-xl mb-4">
                                        <h3 className="text-xs font-bold uppercase mb-2">Vendor Type</h3>
                                        <div className="flex gap-4">
                                            <label className="flex items-center gap-2 cursor-pointer">
                                                <input type="radio" checked={vendorType === 'individual'} onChange={() => setVendorType('individual')} className="accent-black" />
                                                <span className="text-sm font-bold">Individual</span>
                                            </label>
                                            <label className="flex items-center gap-2 cursor-pointer">
                                                <input type="radio" checked={vendorType === 'company'} onChange={() => setVendorType('company')} className="accent-black" />
                                                <span className="text-sm font-bold flex items-center gap-1"><Building2 size={14} /> Company</span>
                                            </label>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase">Brand Name</label>
                                        <input className="w-full bg-background border-2 border-border rounded-lg p-2.5 font-mono text-sm focus:border-black outline-none"
                                            value={brandName} onChange={e => setBrandName(e.target.value)} placeholder="Acme Corp" required />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase">Description</label>
                                        <textarea className="w-full bg-background border-2 border-border rounded-lg p-2.5 font-mono text-sm focus:border-black outline-none"
                                            value={description} onChange={e => setDescription(e.target.value)} placeholder="What does your brand do?" rows={3} required />
                                    </div>

                                    {vendorType === 'company' && (
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase">Company Registration Doc</label>
                                            <div className="flex items-center gap-2">
                                                <label className="flex-1 cursor-pointer bg-background border-2 border-border border-dashed hover:border-black rounded-lg p-3 flex items-center justify-center gap-2 text-sm text-muted-foreground transition-colors">
                                                    <FileText size={16} />
                                                    {companyFile ? 'Doc Uploaded' : 'Upload Registration'}
                                                    <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, setCompanyFile)} accept=".pdf,image/*" />
                                                </label>
                                                {companyFile && <div className="text-green-600 font-bold text-xs">✓ Ready</div>}
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            <button type="submit" disabled={loading} className="tactile-btn w-full py-4 text-base mt-2 disabled:opacity-50">
                                {loading ? 'CREATING ACCOUNT...' : 'COMPLETE REGISTRATION'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
