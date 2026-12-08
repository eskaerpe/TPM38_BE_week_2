import { Router } from 'express';
import categoryRoutes from './categoryRoutes.js';
import plantRoutes from './plantRoutes.js';
import { sendSuccess } from '../utils/response.js';

const router = Router();

router.get('/health', (_req, res) => {
	return sendSuccess(res, {
		statusCode: 200,
		message: 'Plant Collection API is running',
	});
});

router.use('/categories', categoryRoutes);
router.use('/plants', plantRoutes);

export default router;
