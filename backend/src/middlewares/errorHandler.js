import { Prisma } from '@prisma/client';
import { AppError, sendError } from '../utils/response.js';
import { appConfig } from '../config/app.config.js';

export function notFoundHandler(req, res, next) {
	next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404));
}

export function errorHandler(err, req, res, _next) {
	if (err instanceof AppError) {
		return sendError(res, {
			statusCode: err.statusCode,
			message: err.message,
			errors: err.errors,
		});
	}

	// Malformed JSON payload from express.json()
	if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
		return sendError(res, {
			statusCode: 400,
			message: 'Invalid JSON payload in request body',
		});
	}

	if (err instanceof Prisma.PrismaClientKnownRequestError) {
		if (err.code === 'P2002') {
			return sendError(res, {
				statusCode: 409,
				message: 'Data with the same unique value already exists',
			});
		}

		if (err.code === 'P2025') {
			return sendError(res, {
				statusCode: 404,
				message: 'Requested resource was not found',
			});
		}

		if (err.code === 'P2003') {
			const isDelete = req.method === 'DELETE';
			return sendError(res, {
				statusCode: isDelete ? 409 : 400,
				message: isDelete
					? 'Cannot delete category while plants are still assigned to it'
					: 'Referenced categoryId does not exist',
			});
		}
	}

	if (err instanceof Prisma.PrismaClientValidationError) {
		return sendError(res, {
			statusCode: 400,
			message: 'Invalid data format for database operation',
		});
	}

	if (appConfig.nodeEnv !== 'test') {
		console.error('[Unhandled Error]', err);
	}

	return sendError(res, {
		statusCode: 500,
		message: 'Internal server error',
	});
}
