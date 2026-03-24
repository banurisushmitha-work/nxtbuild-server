import { Router } from 'express';
import { generateCode } from '../controllers/generation.controller.js';
import authenticate from '../middleware/auth.middleware.js';

const router = Router();

// All generation routes require authentication
router.use(authenticate);

router.post('/:projectId', generateCode);

export default router;
