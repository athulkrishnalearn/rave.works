import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    password?: string;
    role: 'rave_head' | 'og_vendor' | 'admin' | 'support';
    image?: string;

    // Rave Head Specifics
    interests: string[];
    skills: string[]; // e.g. "Video Editing", "Copywriting"
    portfolio: string[]; // URLs
    rating: number;

    // OD Vendor Specifics
    brandName?: string;
    description?: string;
    vendorType?: 'individual' | 'company';
    companyRegistration?: string; // URL to doc

    // Verification
    verified: boolean; // Computed or duplicate of status === 'verified'
    verificationStatus: 'unverified' | 'pending' | 'verified' | 'rejected';
    idDocument?: string; // URL to ID proof

    createdAt: Date;
    updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['rave_head', 'og_vendor', 'admin', 'support'], required: true, default: 'rave_head' },
    image: { type: String },

    // Rave Head Fields
    interests: { type: [String], default: [] },
    skills: { type: [String], default: [] },
    portfolio: { type: [String], default: [] },
    rating: { type: Number, default: 0 },

    // Vendor Fields
    brandName: { type: String },
    description: { type: String },
    vendorType: { type: String, enum: ['individual', 'company'] },
    companyRegistration: { type: String },

    // Verification
    verified: { type: Boolean, default: false },
    verificationStatus: { type: String, enum: ['unverified', 'pending', 'verified', 'rejected'], default: 'unverified' },
    idDocument: { type: String }
}, { timestamps: true });

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
export default User;
