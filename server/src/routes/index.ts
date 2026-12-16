import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes.js';
import projectRoutes from '../modules/projects/projects.routes.js';
import blogRoutes from '../modules/blogs/blogs.routes.js';
import skillRoutes from '../modules/skills/skills.routes.js';
import experienceRoutes from '../modules/experiences/experiences.routes.js';
import messageRoutes from '../modules/messages/messages.routes.js';
import categoryRoutes from '../modules/categories/categories.routes.js';
import certificateRoutes from '../modules/certifications/certifications.routes.js';
import adminRoutes from '../modules/admin/admin.routes.js';
import currentlyWorkingRoutes from '../modules/currently-working/currently-working.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/categories', categoryRoutes);
router.use('/blogs', blogRoutes);
router.use('/skills', skillRoutes);
router.use('/experiences', experienceRoutes);
router.use('/messages', messageRoutes);
router.use('/certifications', certificateRoutes);
router.use('/currently-working', currentlyWorkingRoutes);

router.use('/admin', adminRoutes);

export default router;
