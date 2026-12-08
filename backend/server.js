import app from './app.js';
import { appConfig } from './src/config/app.config.js';
import prisma from './src/utils/prismaClient.js';

const server = app.listen(appConfig.port, () => {
	console.log(`Server running on http://localhost:${appConfig.port}`);
});

async function shutdown(signal) {
	console.log(`\nReceived ${signal}. Closing server and database connections...`);
	server.close(async () => {
		await prisma.$disconnect();
		process.exit(0);
	});
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
