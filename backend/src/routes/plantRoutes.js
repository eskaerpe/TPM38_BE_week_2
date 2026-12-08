import { Router } from 'express';
import {
	getAllPlants,
	getPlantById,
	createPlant,
	updatePlant,
	deletePlant,
} from '../controllers/plantController.js';
import { validateIdParam, validatePlantBody } from '../middlewares/validator.js';

const router = Router();

router.get('/', getAllPlants);
router.get('/:id', validateIdParam, getPlantById);
router.post('/', validatePlantBody({ partial: false }), createPlant);
router.put('/:id', validateIdParam, validatePlantBody({ partial: false }), updatePlant);
router.patch('/:id', validateIdParam, validatePlantBody({ partial: true }), updatePlant);
router.delete('/:id', validateIdParam, deletePlant);

export default router;
