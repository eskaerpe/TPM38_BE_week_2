import express from 'express';
import cors from 'cors';
import { Prisma } from '@prisma/client';
import routes from './src/routes/index.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', routes);

// Unknown route
app.use((req, res) => {
	res.status(404).json({
		success: false,
		message: `Route ${req.method} ${req.originalUrl} not found`,
	});
});

// Global error handler
app.use((err, req, res, _next) => {
	if (err instanceof Prisma.PrismaClientKnownRequestError) {
		if (err.code === 'P2002') {
			return res.status(409).json({
				success: false,
				message: 'Data with the same unique value already exists',
			});
		}

		if (err.code === 'P2025') {
			return res.status(404).json({
				success: false,
				message: 'Data not found',
			});
		}

		if (err.code === 'P2003') {
			return res.status(req.method === 'DELETE' ? 409 : 400).json({
				success: false,
				message:
					req.method === 'DELETE'
						? 'Category still has plants and cannot be deleted'
						: 'Referenced categoryId does not exist',
			});
		}
	}

	if (err.type === 'entity.parse.failed') {
		return res.status(400).json({
			success: false,
			message: 'Invalid JSON body',
		});
	}

	console.error(err);
	return res.status(500).json({
		success: false,
		message: 'Internal server error',
	});
});

export default app;
