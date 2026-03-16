import { Request, Response } from 'express';
import User from '../models/User';
import Application from '../models/Application';
import Service from '../models/Service';

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getAdminStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalApplications = await Application.countDocuments();
    const pendingApplications = await Application.countDocuments({ status: 'Pending' });
    const completedApplications = await Application.countDocuments({ status: 'Completed' });
    const totalServices = await Service.countDocuments();

    res.json({
      totalUsers,
      totalApplications,
      pendingApplications,
      completedApplications,
      totalServices
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
export const deleteUser = async (req: Request, res: Response): Promise<void> => {
   try {
    const user = await User.findById(req.params.id);

    if (user) {
      if (user.role === 'admin') {
         res.status(400).json({ message: 'Cannot delete admin user' });
         return;
      }
      await Application.deleteMany({ userId: user._id });
      await User.deleteOne({ _id: user._id });
      res.json({ message: 'User removed' });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
   } catch (error) {
     res.status(500).json({ message: 'Server error' });
   }
};
