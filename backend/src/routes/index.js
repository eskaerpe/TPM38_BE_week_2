import { Router } from 'express';
import categoryRoutes from './categoryRoutes.js';
import plantRoutes from './plantRoutes.js';

const router = Router();

router.get('/health', (_req, res) => {
	res.json({ success: true, message: 'API is running' });
});

router.use('/categories', categoryRoutes);
router.use('/plants', plantRoutes);

export default router;
