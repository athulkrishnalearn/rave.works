import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Project from '@/lib/models/Project';
import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'rave-secret-key';

async function getUserFromToken(req: Request) {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.split(' ')[1];
    try { return jwt.verify(token, JWT_SECRET) as any; } catch (e) { return null; }
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectDB();
        const user = await getUserFromToken(req);
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { id } = await params;
        const project = await Project.findById(id)
            .populate('campaign', 'title requirements')
            .populate('vendor', 'name image brandName')
            .populate('creator', 'name image');

        if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 });

        return NextResponse.json({ project });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// Handle Actions (Submit Work, Release Pay)
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectDB();
        const user = await getUserFromToken(req);
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { id } = await params;
        const { action, payload } = await req.json(); // action: 'SUBMIT' | 'PAY'
        const project = await Project.findById(id);
        if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 });

        if (action === 'SUBMIT') {
            // Creator logic
            project.submissionUrl = payload.url;
            project.submissionNote = payload.note;
            project.status = 'SUBMITTED';
            await project.save();
        }
        else if (action === 'PAY') {
            // Vendor logic
            if (project.vendor.toString() !== user.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
            project.paymentStatus = 'RELEASED';
            project.status = 'COMPLETED';
            await project.save();
        }

        return NextResponse.json({ success: true, project });

    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
