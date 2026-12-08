import prisma from '../src/utils/prismaClient.js';

const CATEGORY_NAMES = ['Indoor', 'Outdoor', 'Sukulen', 'Herbal'];

const PLANT_SEED_DATA = [
	// Indoor
	{ name: 'Monstera Deliciosa', price: 185000, careDate: '2026-12-10', categoryName: 'Indoor' },
	{ name: 'Philodendron Birkin', price: 145000, careDate: '2026-12-11', categoryName: 'Indoor' },
	{ name: 'Calathea Orbifolia', price: 120000, careDate: '2026-12-12', categoryName: 'Indoor' },
	{ name: 'Aglaonema Red Anjamani', price: 95000, careDate: '2026-12-13', categoryName: 'Indoor' },
	{ name: 'Sansevieria Laurentii', price: 75000, careDate: '2026-12-15', categoryName: 'Indoor' },
	{ name: 'Peace Lily (Spathiphyllum)', price: 85000, careDate: '2026-12-14', categoryName: 'Indoor' },

	// Outdoor
	{ name: 'Bougainvillea Fuchsia', price: 110000, careDate: '2026-12-09', categoryName: 'Outdoor' },
	{ name: 'Pucuk Merah', price: 135000, careDate: '2026-12-11', categoryName: 'Outdoor' },
	{ name: 'Kamboja Jepang (Adenium)', price: 160000, careDate: '2026-12-16', categoryName: 'Outdoor' },
	{ name: 'Melati Putih', price: 55000, careDate: '2026-12-10', categoryName: 'Outdoor' },
	{ name: 'Palem Kuning', price: 210000, careDate: '2026-12-18', categoryName: 'Outdoor' },
	{ name: 'Aglonema Snow White Outdoor', price: 90000, careDate: '2026-12-12', categoryName: 'Outdoor' },

	// Sukulen
	{ name: 'Echeveria Elegans', price: 45000, careDate: '2026-12-19', categoryName: 'Sukulen' },
	{ name: 'Haworthia Cooperi', price: 65000, careDate: '2026-12-20', categoryName: 'Sukulen' },
	{ name: 'Jade Plant (Crassula Ovata)', price: 80000, careDate: '2026-12-17', categoryName: 'Sukulen' },
	{ name: 'Kaktus Koboi Mini', price: 50000, careDate: '2026-12-22', categoryName: 'Sukulen' },
	{ name: 'String of Pearls', price: 70000, careDate: '2026-12-15', categoryName: 'Sukulen' },
	{ name: 'Lithops Living Stone', price: 95000, careDate: '2026-12-25', categoryName: 'Sukulen' },

	// Herbal
	{ name: 'Mint (Mentha Piperita)', price: 30000, careDate: '2026-12-09', categoryName: 'Herbal' },
	{ name: 'Rosemary', price: 45000, careDate: '2026-12-10', categoryName: 'Herbal' },
	{ name: 'Kemangi Manis (Sweet Basil)', price: 25000, careDate: '2026-12-09', categoryName: 'Herbal' },
	{ name: 'Lavender Inggris', price: 65000, careDate: '2026-12-12', categoryName: 'Herbal' },
	{ name: 'Lidah Buaya (Aloe Vera)', price: 40000, careDate: '2026-12-14', categoryName: 'Herbal' },
	{ name: 'Thyme Segar', price: 35000, careDate: '2026-12-11', categoryName: 'Herbal' },
];

async function main() {
	console.log('Seeding categories and plants...');

	await prisma.plant.deleteMany();

	const categoryMap = {};
	for (const name of CATEGORY_NAMES) {
		const category = await prisma.category.upsert({
			where: { name },
			update: {},
			create: { name },
		});
		categoryMap[name] = category.id;
	}

	const plantRecords = PLANT_SEED_DATA.map((plant) => ({
		name: plant.name,
		price: plant.price,
		careDate: new Date(plant.careDate),
		categoryId: categoryMap[plant.categoryName],
	}));

	const result = await prisma.plant.createMany({
		data: plantRecords,
	});

	console.log(`Seeded ${CATEGORY_NAMES.length} categories and ${result.count} plants.`);
}

main()
	.catch((err) => {
		console.error('Seed error:', err);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
