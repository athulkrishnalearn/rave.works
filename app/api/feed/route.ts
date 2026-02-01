import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Work from '@/lib/models/Work';
import Campaign from '@/lib/models/Campaign';
import User from '@/lib/models/User';

export async function GET() {
    try {
        await connectDB();

        // Fetch recent Works
        const works = await Work.find()
            .populate('author', 'name image role')
            .populate('resharedCampaign', 'title') // Create a lightweight population
            .sort({ createdAt: -1 })
            .limit(20)
            .lean();

        // Fetch active Campaigns
        const campaigns = await Campaign.find({ status: 'active' })
            .populate('vendorId', 'name image role verified') // populate vendor as author for feed consistency
            .sort({ createdAt: -1 })
            .limit(10)
            .lean();

        // Normalize and Merge
        const feedItems = [
            ...works.map(w => ({ ...w, type: 'work', author: w.author })),
            // Map campaign vendor to author structure
            ...campaigns.map(c => ({
                ...c,
                type: 'campaign',
                author: c.vendorId,
                content: { text: c.description, title: c.title } // normalize content structure if needed
            }))
        ];

        // Shuffle or Sort by Date
        feedItems.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        return NextResponse.json({ feed: feedItems });

    } catch (error) {
        console.error('Feed API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
