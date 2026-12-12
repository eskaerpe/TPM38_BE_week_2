import prisma from '../prisma.js';

const plantInclude = {
	category: {
		select: { id: true, name: true },
	},
};

function parseId(value) {
	const id = Number(value);
	return Number.isInteger(id) && id > 0 ? id : null;
}

function isPositiveInteger(value) {
	return typeof value === 'number' && Number.isInteger(value) && value > 0;
}

function isValidDate(value) {
	return typeof value === 'string' && value.trim() !== '' && !Number.isNaN(new Date(value).getTime());
}

function validatePlant(body, partial) {
	const errors = {};
	const data = {};

	if (!partial || body.name !== undefined) {
		if (typeof body.name !== 'string' || body.name.trim().length < 2 || body.name.trim().length > 150) {
			errors.name = 'Plant name must be a string between 2 and 150 characters';
		} else {
			data.name = body.name.trim();
		}
	}

	if (!partial || body.price !== undefined) {
		if (!isPositiveInteger(body.price)) {
			errors.price = 'Price must be a positive integer';
		} else {
			data.price = body.price;
		}
	}

	if (!partial || body.careDate !== undefined) {
		if (!isValidDate(body.careDate)) {
			errors.careDate = 'careDate must be a valid date string (e.g. YYYY-MM-DD)';
		} else {
			data.careDate = new Date(body.careDate);
		}
	}

	if (!partial || body.categoryId !== undefined) {
		if (!isPositiveInteger(body.categoryId)) {
			errors.categoryId = 'categoryId must be a positive integer';
		} else {
			data.categoryId = body.categoryId;
		}
	}

	if (partial && Object.keys(data).length === 0 && Object.keys(errors).length === 0) {
		errors.body = 'At least one field must be provided for update';
	}

	return { data, errors };
}

function badRequest(res, message, errors) {
	return res.status(400).json({ success: false, message, errors });
}

export async function getPlants(req, res, next) {
	const where = {};
	const { categoryId, search } = req.query;

	if (categoryId !== undefined && categoryId !== '') {
		const parsedCategoryId = Number(categoryId);
		if (!Number.isInteger(parsedCategoryId) || parsedCategoryId <= 0) {
			return badRequest(res, 'Query parameter categoryId must be a positive integer');
		}
		where.categoryId = parsedCategoryId;
	}

	if (typeof search === 'string' && search.trim() !== '') {
		where.name = { contains: search.trim() };
	}

	try {
		const plants = await prisma.plant.findMany({
			where,
			include: plantInclude,
			orderBy: { id: 'desc' },
		});

		return res.json({
			success: true,
			message: 'Plants retrieved successfully',
			data: plants,
		});
	} catch (error) {
		return next(error);
	}
}

export async function getPlant(req, res, next) {
	const id = parseId(req.params.id);
	if (!id) return badRequest(res, 'Parameter id must be a positive integer');

	try {
		const plant = await prisma.plant.findUnique({
			where: { id },
			include: plantInclude,
		});

		if (!plant) {
			return res.status(404).json({ success: false, message: 'Plant not found' });
		}

		return res.json({
			success: true,
			message: 'Plant retrieved successfully',
			data: plant,
		});
	} catch (error) {
		return next(error);
	}
}

export async function createPlant(req, res, next) {
	const { data, errors } = validatePlant(req.body ?? {}, false);
	if (Object.keys(errors).length > 0) return badRequest(res, 'Validation failed', errors);

	try {
		const plant = await prisma.plant.create({
			data,
			include: plantInclude,
		});

		return res.status(201).json({
			success: true,
			message: 'Plant created successfully',
			data: plant,
		});
	} catch (error) {
		return next(error);
	}
}

export async function updatePlant(req, res, next) {
	const id = parseId(req.params.id);
	if (!id) return badRequest(res, 'Parameter id must be a positive integer');

	const partial = req.method === 'PATCH';
	const { data, errors } = validatePlant(req.body ?? {}, partial);
	if (Object.keys(errors).length > 0) return badRequest(res, 'Validation failed', errors);

	try {
		const plant = await prisma.plant.update({
			where: { id },
			data,
			include: plantInclude,
		});

		return res.json({
			success: true,
			message: 'Plant updated successfully',
			data: plant,
		});
	} catch (error) {
		return next(error);
	}
}

export async function deletePlant(req, res, next) {
	const id = parseId(req.params.id);
	if (!id) return badRequest(res, 'Parameter id must be a positive integer');

	try {
		await prisma.plant.delete({ where: { id } });
		return res.status(204).send();
	} catch (error) {
		return next(error);
	}
}
