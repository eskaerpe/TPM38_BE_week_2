import prisma from '../utils/prismaClient.js';
import { AppError, sendSuccess } from '../utils/response.js';

const categoryInclude = {
	plants: {
		select: {
			id: true,
			name: true,
			price: true,
			careDate: true,
		},
		orderBy: { id: 'asc' },
	},
	_count: {
		select: { plants: true },
	},
};

export async function getAllCategories(_req, res, next) {
	try {
		const categories = await prisma.category.findMany({
			include: categoryInclude,
			orderBy: { id: 'asc' },
		});

		return sendSuccess(res, {
			statusCode: 200,
			message: 'Categories retrieved successfully',
			data: categories,
		});
	} catch (err) {
		return next(err);
	}
}

export async function getCategoryById(req, res, next) {
	try {
		const category = await prisma.category.findUnique({
			where: { id: req.parsedId },
			include: categoryInclude,
		});

		if (!category) {
			return next(new AppError('Category not found', 404));
		}

		return sendSuccess(res, {
			statusCode: 200,
			message: 'Category retrieved successfully',
			data: category,
		});
	} catch (err) {
		return next(err);
	}
}

export async function createCategory(req, res, next) {
	try {
		const category = await prisma.category.create({
			data: req.validatedBody,
		});

		return sendSuccess(res, {
			statusCode: 201,
			message: 'Category created successfully',
			data: category,
		});
	} catch (err) {
		return next(err);
	}
}

export async function updateCategory(req, res, next) {
	try {
		const category = await prisma.category.update({
			where: { id: req.parsedId },
			data: req.validatedBody,
		});

		return sendSuccess(res, {
			statusCode: 200,
			message: 'Category updated successfully',
			data: category,
		});
	} catch (err) {
		return next(err);
	}
}

export async function deleteCategory(req, res, next) {
	try {
		await prisma.category.delete({
			where: { id: req.parsedId },
		});

		return res.status(204).send();
	} catch (err) {
		return next(err);
	}
}
