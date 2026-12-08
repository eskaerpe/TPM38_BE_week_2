import { Router } from 'express';
import {
	getAllCategories,
	getCategoryById,
	createCategory,
	updateCategory,
	deleteCategory,
} from '../controllers/categoryController.js';
import { validateIdParam, validateCategoryBody } from '../middlewares/validator.js';

const router = Router();

router.get('/', getAllCategories);
router.get('/:id', validateIdParam, getCategoryById);
router.post('/', validateCategoryBody({ partial: false }), createCategory);
router.put('/:id', validateIdParam, validateCategoryBody({ partial: false }), updateCategory);
router.patch('/:id', validateIdParam, validateCategoryBody({ partial: true }), updateCategory);
router.delete('/:id', validateIdParam, deleteCategory);

export default router;
