import express from 'express';
import {
  createApplication,
  getMyApplications,
  getApplications,
  getApplicationById,
  updateApplicationStatus,
} from '../controllers/applicationController';
import { protect, admin } from '../middleware/auth';

const router = express.Router();

router.route('/').post(protect, createApplication).get(protect, admin, getApplications);
router.route('/my-applications').get(protect, getMyApplications);
router.route('/:id').get(protect, getApplicationById);
router.route('/:id/status').put(protect, admin, updateApplicationStatus);

export default router;
