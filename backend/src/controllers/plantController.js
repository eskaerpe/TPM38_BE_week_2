import prisma from '../utils/prismaClient.js';
import { AppError, sendSuccess } from '../utils/response.js';

const plantInclude = {
	category: {
		select: {
			id: true,
			name: true,
		},
	},
};

export async function getAllPlants(req, res, next) {
	try {
		const { categoryId, search } = req.query;
		const where = {};

		if (categoryId !== undefined && categoryId !== '') {
			const parsedCategoryId = Number(categoryId);
			if (!Number.isInteger(parsedCategoryId) || parsedCategoryId <= 0) {
				return next(new AppError('Query parameter categoryId must be a positive integer', 400));
			}
			where.categoryId = parsedCategoryId;
		}

		if (typeof search === 'string' && search.trim()) {
			where.name = {
				contains: search.trim(),
			};
		}

		const plants = await prisma.plant.findMany({
			where,
			include: plantInclude,
			orderBy: { id: 'desc' },
		});

		return sendSuccess(res, {
			statusCode: 200,
			message: 'Plants retrieved successfully',
			data: plants,
		});
	} catch (err) {
		return next(err);
	}
}

export async function getPlantById(req, res, next) {
	try {
		const plant = await prisma.plant.findUnique({
			where: { id: req.parsedId },
			include: plantInclude,
		});

		if (!plant) {
			return next(new AppError('Plant not found', 404));
		}

		return sendSuccess(res, {
			statusCode: 200,
			message: 'Plant retrieved successfully',
			data: plant,
		});
	} catch (err) {
		return next(err);
	}
}

export async function createPlant(req, res, next) {
	try {
		const plant = await prisma.plant.create({
			data: req.validatedBody,
			include: plantInclude,
		});

		return sendSuccess(res, {
			statusCode: 201,
			message: 'Plant created successfully',
			data: plant,
		});
	} catch (err) {
		return next(err);
	}
}

export async function updatePlant(req, res, next) {
	try {
		const plant = await prisma.plant.update({
			where: { id: req.parsedId },
			data: req.validatedBody,
			include: plantInclude,
		});

		return sendSuccess(res, {
			statusCode: 200,
			message: 'Plant updated successfully',
			data: plant,
		});
	} catch (err) {
		return next(err);
	}
}

export async function deletePlant(req, res, next) {
	try {
		await prisma.plant.delete({
			where: { id: req.parsedId },
		});

		return res.status(204).send();
	} catch (err) {
		return next(err);
	}
}
