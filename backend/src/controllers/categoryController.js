import prisma from '../prisma.js';

const categoryInclude = {
	plants: {
		select: { id: true, name: true, price: true, careDate: true },
		orderBy: { id: 'asc' },
	},
	_count: {
		select: { plants: true },
	},
};

function parseId(value) {
	const id = Number(value);
	return Number.isInteger(id) && id > 0 ? id : null;
}

function validateName(name) {
	if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
		return 'Category name must be a string between 2 and 100 characters';
	}
	return null;
}

function badRequest(res, message, errors) {
	return res.status(400).json({ success: false, message, errors });
}

export async function getCategories(_req, res) {
	const categories = await prisma.category.findMany({
		include: categoryInclude,
		orderBy: { id: 'asc' },
	});

	return res.json({
		success: true,
		message: 'Categories retrieved successfully',
		data: categories,
	});
}

export async function getCategory(req, res) {
	const id = parseId(req.params.id);
	if (!id) return badRequest(res, 'Parameter id must be a positive integer');

	const category = await prisma.category.findUnique({
		where: { id },
		include: categoryInclude,
	});

	if (!category) {
		return res.status(404).json({ success: false, message: 'Category not found' });
	}

	return res.json({
		success: true,
		message: 'Category retrieved successfully',
		data: category,
	});
}

export async function createCategory(req, res) {
	const nameError = validateName(req.body?.name);
	if (nameError) return badRequest(res, 'Validation failed', { name: nameError });

	const category = await prisma.category.create({
		data: { name: req.body.name.trim() },
	});

	return res.status(201).json({
		success: true,
		message: 'Category created successfully',
		data: category,
	});
}

export async function updateCategory(req, res) {
	const id = parseId(req.params.id);
	if (!id) return badRequest(res, 'Parameter id must be a positive integer');

	const nameError = validateName(req.body?.name);
	if (nameError) return badRequest(res, 'Validation failed', { name: nameError });

	const category = await prisma.category.update({
		where: { id },
		data: { name: req.body.name.trim() },
	});

	return res.json({
		success: true,
		message: 'Category updated successfully',
		data: category,
	});
}

export async function deleteCategory(req, res) {
	const id = parseId(req.params.id);
	if (!id) return badRequest(res, 'Parameter id must be a positive integer');

	await prisma.category.delete({ where: { id } });
	return res.status(204).send();
}
