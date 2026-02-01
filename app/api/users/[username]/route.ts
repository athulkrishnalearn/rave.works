import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import Campaign from '@/lib/models/Campaign';

export async function GET(req: Request, { params }: { params: Promise<{ username: string }> }) {
    try {
        await connectDB();

        // Try to find by ID first (if username is an ID), then by name (approximate username)
        // Since we don't have a 'username' field strictly, we'll use 'name' or '_id'.
        // Real app should have a unique username field.

        const { username } = await params;
        const decodedUsername = decodeURIComponent(username);

        let user: any = null;

        try {
            user = await User.findOne({ _id: decodedUsername }).select('-password');
        } catch (e) {
            // If decodedUsername is not a valid ObjectId, findOne throws CastError
            // We ignore it and try finding by name
        }

        if (!user) {
            user = await User.findOne({ name: decodedUsername }).select('-password');
        }

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Fetch related data
        let relatedData: any = {};
        if (user.role === 'og_vendor') {
            relatedData.campaigns = await Campaign.find({ vendorId: user._id, status: 'active' });
        } else {
            // For Heads, maybe show portfolio or past works? 
            // We defined Work model in seed but not used much yet.
            // keeping it simple for now.
        }

        return NextResponse.json({ user, ...relatedData });

    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
