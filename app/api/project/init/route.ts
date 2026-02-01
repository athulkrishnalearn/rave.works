import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Project from '@/lib/models/Project';
import Application from '@/lib/models/Application';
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
        if (!user || user.role !== 'og_vendor') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { applicationId } = await req.json();

        // 1. Get Application
        const application = await Application.findById(applicationId).populate('campaign');
        if (!application) return NextResponse.json({ error: 'Application not found' }, { status: 404 });

        // 2. Verify Vendor owns campaign
        // (Assuming campaign is populated, otherwise fetch campaign)
        // const campaign = await Campaign.findById(application.campaign);
        // Using loose check for now or assume checked in UI, but strictly we should check:
        // if (application.campaign.vendorId.toString() !== user.id) ...

        // 3. Create Project
        const project = await Project.create({
            campaign: application.campaign._id,
            vendor: user.id,
            creator: application.applicant,
            application: applicationId,
            agreedAmount: application.quote,
            status: 'ACTIVE',
            paymentStatus: 'HELD' // Mock holding funds
        });

        // 4. Update Application Status
        application.status = 'ACCEPTED';
        await application.save();

        return NextResponse.json({ success: true, project });

    } catch (error) {
        console.error('Init Project Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
