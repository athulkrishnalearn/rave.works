import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'rave-secret-key';

export async function POST(req: Request) {
    try {
        await connectDB();
        const { name, email, password, role, interests, skills, brandName, description, idDocument, vendorType, companyRegistration } = await req.json();

        // Validate required fields
        if (!name || !email || !password || !role) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Check availability
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ error: 'Email already exists' }, { status: 400 });
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Build User Object
        const userData: any = {
            name,
            email,
            password: hashedPassword,
            role,
            verified: false,
            verificationStatus: 'pending', // Default to pending
            idDocument // Save URL
        };

        if (role === 'rave_head') {
            userData.interests = interests || [];
            userData.skills = skills || [];
        } else if (role === 'og_vendor') {
            userData.brandName = brandName || name;
            userData.description = description || '';
            userData.vendorType = vendorType || 'individual';
            if (vendorType === 'company') {
                userData.companyRegistration = companyRegistration;
            }
        }

        const user = await User.create(userData);

        // Generate Token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Return User (excluding password)
        const userPayload = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            image: user.image,
            brandName: user.brandName
        };

        return NextResponse.json({ token, user: userPayload }, { status: 201 });

    } catch (error) {
        console.error('Signup Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
