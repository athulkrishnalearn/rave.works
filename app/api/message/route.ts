import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Message from '@/lib/models/Message';
import User from '@/lib/models/User';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'rave-secret-key';

async function getUserFromToken(req: Request) {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.split(' ')[1];
    try { return jwt.verify(token, JWT_SECRET) as any; } catch (e) { return null; }
}

export async function POST(req: Request) {
    try {
        await connectDB();
        const user = await getUserFromToken(req);
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const body = await req.json(); // { recipientId, content, budget?, relatedWorkId? }

        const message = await Message.create({
            sender: user.id,
            recipient: body.recipientId, // This must be passed from frontend
            content: body.content,
            budget: body.budget,
            relatedWork: body.relatedWorkId
        });

        return NextResponse.json({ success: true, message });
    } catch (error) {
        console.error('Message Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        await connectDB();
        const user = await getUserFromToken(req);
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        // Simple Inbox: Get messages where I am recipient
        const inbox = await Message.find({ recipient: user.id })
            .populate('sender', 'name image role')
            .populate('relatedWork', 'title')
            .sort({ createdAt: -1 });

        return NextResponse.json({ inbox });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
