import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Application from '@/lib/models/Application';
import Campaign from '@/lib/models/Campaign';
import Message from '@/lib/models/Message';
import Work from '@/lib/models/Work';
import Project from '@/lib/models/Project';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'rave-secret-key';

async function getUserFromToken(req: Request) {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.split(' ')[1];
    try { return jwt.verify(token, JWT_SECRET) as any; } catch (e) { return null; }
}

export async function GET(req: Request) {
    try {
        await connectDB();
        const user = await getUserFromToken(req);
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        // 1. Inbox (Messages Received) - for everyone
        const inbox = await Message.find({ recipient: user.id })
            .populate('sender', 'name image')
            .sort({ createdAt: -1 })
            .limit(10);

        let data: any = { inbox };

        if (user.role === 'og_vendor') {
            // VENDOR DASHBOARD DATA
            // Get my campaigns and count applications
            const campaigns = await Campaign.find({ vendorId: user.id }).lean();

            const campaignsWithApps = await Promise.all(campaigns.map(async (c: any) => {
                const appCount = await Application.countDocuments({ campaign: c._id });
                // Get recent applicants
                const recentApps = await Application.find({ campaign: c._id })
                    .populate('applicant', 'name image')
                    .sort({ createdAt: -1 })
                    .limit(3);

                return { ...c, appCount, recentApps };
            }));

            data.campaigns = campaignsWithApps;

        } else {
            // RAVE HEAD DASHBOARD DATA
            // RAVE HEAD DASHBOARD DATA
            const myApplications = await Application.find({ applicant: user.id })
                .populate('campaign', 'title status type payAmount')
                .sort({ createdAt: -1 })
                .lean();

            // Attach Project ID if accepted
            const appsWithProjects = await Promise.all(myApplications.map(async (app: any) => {
                let project = null;
                if (app.status === 'ACCEPTED') {
                    // Lazy import or use mongoose.models to avoid circular deps if needed, 
                    // but here we can just import Project at top (already imported? No, need to import).
                    // Using the imported Project model directly
                    project = await Project.findOne({ application: app._id }).select('_id status');
                }
                return { ...app, project };
            }));

            data.applications = appsWithProjects;
        }

        return NextResponse.json(data);

    } catch (error) {
        console.error('Dashboard API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
