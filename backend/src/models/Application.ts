import mongoose, { Document, Schema } from 'mongoose';
import { IUser } from './User';
import { IService } from './Service';

export interface IApplication extends Document {
  userId: mongoose.Types.ObjectId | IUser;
  serviceId: mongoose.Types.ObjectId | IService;
  serviceName: string;
  fullName: string;
  phone: string;
  aadhaar: string;
  address: string;
  documents: string[];
  status: 'Pending' | 'In Process' | 'Completed' | 'Rejected';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    serviceId: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
    serviceName: { type: String, required: true },
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    aadhaar: { type: String, required: true },
    address: { type: String, required: true },
    documents: [{ type: String }],
    status: {
      type: String,
      enum: ['Pending', 'In Process', 'Completed', 'Rejected'],
      default: 'Pending',
    },
    notes: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Application || mongoose.model<IApplication>('Application', ApplicationSchema);
