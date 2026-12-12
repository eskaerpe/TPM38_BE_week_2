import { Router } from 'express';
import {
	getPlants,
	getPlant,
	createPlant,
	updatePlant,
	deletePlant,
} from '../controllers/plantController.js';

const router = Router();

router.get('/', getPlants);
router.get('/:id', getPlant);
router.post('/', createPlant);
router.put('/:id', updatePlant);
router.patch('/:id', updatePlant);
router.delete('/:id', deletePlant);

export default router;
