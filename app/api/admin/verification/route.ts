import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';

export async function GET(req: Request) {
    try {
        await connectDB();

        // In real app, verify Admin session here!
        // const session = await getServerSession...

        const users = await User.find({ verificationStatus: 'pending' }).sort({ createdAt: -1 });

        return NextResponse.json({ users });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        await connectDB();
        const { userId, status } = await req.json();

        if (!['verified', 'rejected'].includes(status)) {
            return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
        }

        const user = await User.findByIdAndUpdate(userId, {
            verificationStatus: status,
            verified: status === 'verified' // Sync boolean field
        }, { new: true });

        return NextResponse.json({ success: true, user });

    } catch (error) {
        return NextResponse.json({ error: 'Update failed' }, { status: 500 });
    }
}
