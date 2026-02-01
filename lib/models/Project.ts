import mongoose, { Schema, Document, Model } from 'mongoose';

export type ProjectStatus = 'ACTIVE' | 'SUBMITTED' | 'REVISION' | 'COMPLETED';
export type PaymentStatus = 'PENDING' | 'HELD' | 'RELEASED';

export interface IProject extends Document {
    campaign: mongoose.Types.ObjectId;
    vendor: mongoose.Types.ObjectId;
    creator: mongoose.Types.ObjectId;
    application: mongoose.Types.ObjectId; // Source application

    status: ProjectStatus;
    paymentStatus: PaymentStatus;
    agreedAmount: number;

    // Delivery
    submissionUrl?: string;
    submissionNote?: string;

    createdAt: Date;
    updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>({
    campaign: { type: Schema.Types.ObjectId, ref: 'Campaign', required: true },
    vendor: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    creator: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    application: { type: Schema.Types.ObjectId, ref: 'Application', required: true },

    status: { type: String, enum: ['ACTIVE', 'SUBMITTED', 'REVISION', 'COMPLETED'], default: 'ACTIVE' },
    paymentStatus: { type: String, enum: ['PENDING', 'HELD', 'RELEASED'], default: 'PENDING' },
    agreedAmount: { type: Number, required: true },

    submissionUrl: { type: String },
    submissionNote: { type: String },

}, { timestamps: true });

const Project: Model<IProject> = mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
export default Project;
