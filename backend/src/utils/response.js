export class AppError extends Error {
	/**
	 * Operational HTTP error with status code and optional validation details.
	 */
	constructor(message, statusCode = 500, errors = null) {
		super(message);
		this.name = 'AppError';
		this.statusCode = statusCode;
		this.errors = errors;
	}
}

export function sendSuccess(res, { statusCode = 200, message = 'Success', data = null } = {}) {
	const payload = {
		success: true,
		message,
	};

	if (data !== null && data !== undefined) {
		payload.data = data;
	}

	return res.status(statusCode).json(payload);
}

export function sendError(res, { statusCode = 500, message = 'Internal Server Error', errors = null } = {}) {
	const payload = {
		success: false,
		message,
	};

	if (errors) {
		payload.errors = errors;
	}

	return res.status(statusCode).json(payload);
}
