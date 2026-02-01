"use client";

import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import { Send, Search } from 'lucide-react';

export default function InboxPage() {
    const { user, token } = useAuth();
    const [messages, setMessages] = useState<any[]>([]);
    const [inputText, setInputText] = useState('');
    const [loading, setLoading] = useState(true);

    // Simplification: In a real app, we'd group messages by conversation.
    // For this prototype, we'll just show a single linear timeline or "Global Inbox" for simplicity,
    // OR we filter by unique senders. Let's do a conversation view.

    useEffect(() => {
        if (!token) return;
        fetchMessages();
    }, [token]);

    async function fetchMessages() {
        try {
            const res = await fetch('/api/message', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (data.inbox) setMessages(data.inbox);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    }

    async function handleSend() {
        if (!inputText.trim()) return;
        // Mock sending to a demo user if no conversation selected
        // In real app, we need to select a user first.
        // For MVP: Let's assume we are replying to the last person who messaged us, or a default 'head@rave.com'

        // This part is tricky without a selected conversation. 
        // I will just make the UI look good for the Received Messages for now.
        alert("Sending not fully wired in prototype. Use Proposal feature to start chats.");
        setInputText('');
    }

    return (
        <div className="min-h-screen bg-background text-foreground pb-20 md:pb-0 font-sans flex">
            <Sidebar />

            <div className="md:pl-20 flex w-full h-screen overflow-hidden">
                {/* Conversations Sidebar */}
                <div className="w-80 border-r border-border bg-card hidden md:flex flex-col">
                    <div className="p-4 border-b border-border">
                        <h1 className="text-xl font-black uppercase tracking-tighter">Messages</h1>
                        <div className="mt-4 relative">
                            <Search size={16} className="absolute left-3 top-3 text-muted-foreground" />
                            <input className="w-full bg-muted rounded-lg py-2 pl-9 pr-4 text-xs font-bold uppercase" placeholder="Search..." />
                        </div>
                    </div>
                    <div className="overflow-y-auto flex-1">
                        {messages.map(msg => (
                            <div key={msg._id} className="p-4 border-b border-border hover:bg-muted/50 cursor-pointer transition-colors">
                                <div className="flex justify-between mb-1">
                                    <span className="font-bold text-sm">{msg.sender?.name}</span>
                                    <span className="text-[10px] text-muted-foreground">Now</span>
                                </div>
                                <p className="text-xs text-muted-foreground truncate">{msg.content}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 flex flex-col bg-background relative">
                    {/* Header */}
                    <div className="p-4 border-b border-border flex items-center justify-between">
                        <h2 className="font-bold uppercase">Active Chat</h2>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-4">
                        {/* Mock Bubble */}
                        <div className="flex gap-3">
                            <div className="w-8 h-8 bg-muted rounded-full"></div>
                            <div className="bg-muted p-3 rounded-tr-xl rounded-br-xl rounded-bl-xl max-w-md">
                                <p className="text-sm">Welcome to the secure chat system.</p>
                            </div>
                        </div>

                        {messages.map(msg => (
                            <div key={msg._id} className="flex gap-3">
                                <div className="w-8 h-8 bg-black rounded-full overflow-hidden">
                                    {msg.sender?.image && <img src={msg.sender.image} className="w-full h-full object-cover" />}
                                </div>
                                <div className="bg-muted p-3 rounded-tr-xl rounded-br-xl rounded-bl-xl max-w-md">
                                    <p className="text-sm">{msg.content}</p>
                                    {msg.budget && <div className="mt-2 text-xs font-bold uppercase bg-background/50 p-1 rounded inline-block">Offer: ${msg.budget}</div>}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-border bg-background">
                        <div className="flex gap-2">
                            <input
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                className="flex-1 bg-muted rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                                placeholder="Type a message..."
                            />
                            <button onClick={handleSend} className="bg-black text-white p-3 rounded-lg hover:bg-primary hover:text-black transition-colors">
                                <Send size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
