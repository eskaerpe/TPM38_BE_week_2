import { AppError } from '../utils/response.js';

export function validateIdParam(req, _res, next) {
	const rawId = req.params.id;
	const parsed = Number(rawId);

	if (!rawId || !Number.isInteger(parsed) || parsed <= 0) {
		return next(new AppError('Parameter id must be a positive integer', 400));
	}

	req.parsedId = parsed;
	return next();
}

export function validateCategoryBody({ partial = false } = {}) {
	return (req, _res, next) => {
		const { name } = req.body ?? {};
		const errors = {};

		if (!partial || name !== undefined) {
			if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
				errors.name = 'Category name must be a string between 2 and 100 characters';
			}
		}

		if (partial && name === undefined) {
			return next(new AppError('At least one field (name) must be provided for update', 400));
		}

		if (Object.keys(errors).length > 0) {
			return next(new AppError('Validation failed', 400, errors));
		}

		req.validatedBody = {
			name: name.trim(),
		};
		return next();
	};
}

function isValidDateString(value) {
	if (typeof value !== 'string' || !value.trim()) {
		return false;
	}
	const date = new Date(value);
	return !Number.isNaN(date.getTime());
}

export function validatePlantBody({ partial = false } = {}) {
	return (req, _res, next) => {
		const body = req.body ?? {};
		const { name, price, careDate, categoryId } = body;
		const errors = {};
		const validated = {};

		if (!partial || name !== undefined) {
			if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 150) {
				errors.name = 'Plant name must be a string between 2 and 150 characters';
			} else {
				validated.name = name.trim();
			}
		}

		if (!partial || price !== undefined) {
			const numericPrice = Number(price);
			if (price === '' || price === null || !Number.isInteger(numericPrice) || numericPrice <= 0) {
				errors.price = 'Price must be a positive integer';
			} else {
				validated.price = numericPrice;
			}
		}

		if (!partial || careDate !== undefined) {
			if (!isValidDateString(careDate)) {
				errors.careDate = 'careDate must be a valid date string (e.g. YYYY-MM-DD)';
			} else {
				validated.careDate = new Date(careDate);
			}
		}

		if (!partial || categoryId !== undefined) {
			const numericCategoryId = Number(categoryId);
			if (
				categoryId === '' ||
				categoryId === null ||
				!Number.isInteger(numericCategoryId) ||
				numericCategoryId <= 0
			) {
				errors.categoryId = 'categoryId must be a positive integer';
			} else {
				validated.categoryId = numericCategoryId;
			}
		}

		if (partial && Object.keys(validated).length === 0 && Object.keys(errors).length === 0) {
			return next(
				new AppError(
					'At least one field (name, price, careDate, categoryId) must be provided for update',
					400,
				),
			);
		}

		if (Object.keys(errors).length > 0) {
			return next(new AppError('Validation failed', 400, errors));
		}

		req.validatedBody = validated;
		return next();
	};
}
