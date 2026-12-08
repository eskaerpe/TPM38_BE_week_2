import express from 'express';
import cors from 'cors';
import { appConfig } from './src/config/app.config.js';
import apiRoutes from './src/routes/index.js';
import { notFoundHandler, errorHandler } from './src/middlewares/errorHandler.js';

const app = express();

app.use(
	cors({
		origin: appConfig.corsOrigin,
	}),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
