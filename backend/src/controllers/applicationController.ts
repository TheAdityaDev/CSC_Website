import { Request, Response } from 'express';
import Application from '../models/Application';

// @desc    Create new application
// @route   POST /api/applications
// @access  Private
export const createApplication = async (req: Request, res: Response): Promise<void> => {
  try {
    const { serviceId, serviceName, fullName, phone, aadhaar, address, documents, notes } = req.body;

    if (!serviceId || !fullName || !phone || !aadhaar || !address) {
      res.status(400).json({ message: 'Please provide all required fields' });
      return;
    }

    const application = new Application({
      userId: req.user._id,
      serviceId,
      serviceName,
      fullName,
      phone,
      aadhaar,
      address,
      documents: documents || [],
      status: 'Pending',
      notes,
    });

    const createdApplication = await application.save();
    res.status(201).json(createdApplication);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get logged in user applications
// @route   GET /api/applications/my-applications
// @access  Private
export const getMyApplications = async (req: Request, res: Response): Promise<void> => {
  try {
    const applications = await Application.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all applications
// @route   GET /api/applications
// @access  Private/Admin
export const getApplications = async (req: Request, res: Response): Promise<void> => {
  try {
    const applications = await Application.find({}).populate('userId', 'name email phone').sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get application by ID
// @route   GET /api/applications/:id
// @access  Private
export const getApplicationById = async (req: Request, res: Response): Promise<void> => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('userId', 'name email phone')
      .populate('serviceId', 'name icon');

    if (application) {
      // Check if the user is admin or the application belongs to the user
      if (req.user.role === 'admin' || application.userId._id.toString() === req.user._id.toString()) {
        res.json(application);
      } else {
         res.status(403).json({ message: 'Not authorized to view this application' });
      }
    } else {
      res.status(404).json({ message: 'Application not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private/Admin
export const updateApplicationStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, notes } = req.body;
    const application = await Application.findById(req.params.id);

    if (application) {
      application.status = status || application.status;
      if (notes !== undefined) {
         application.notes = notes;
      }

      const updatedApplication = await application.save();
      res.json(updatedApplication);
    } else {
      res.status(404).json({ message: 'Application not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
