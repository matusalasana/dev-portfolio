import { Router } from 'express';

import { AuthController } from './auth.controller.js';
import { requireAuth } from '../../middleware/auth.middleware.js';
import { validate } from '../../middleware/validation.middleware.js';
import { loginSchema, registerSchema } from "./auth.validation.js"

const router = Router();

router.post('/login', validate(loginSchema), AuthController.login);
router.post('/logout', AuthController.logout);
router.get('/me', requireAuth, AuthController.getMe);
router.post('/register', validate(registerSchema), AuthController.register);

export default router;
