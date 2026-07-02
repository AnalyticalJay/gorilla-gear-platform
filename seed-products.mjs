import { drizzle } from 'drizzle-orm/mysql2';
import { brands, categories, products } from './drizzle/schema.ts';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL environment variable is not set');
  process.exit(1);
}

const db = drizzle(DATABASE_URL);

// Sample product data extracted from the price list
const seedData = {
  brands: [
    {
      name: 'Keifei Pharmaceuticals',
      slug: 'keifei-pharmaceuticals',
      description: 'Premium pharmaceutical-grade performance supplements and peptides',
      imageUrl: null,
      isActive: true,
    },
    {
      name: 'Ouroboros Labs',
      slug: 'ouroboros-labs',
      description: 'Advanced peptide research and development',
      imageUrl: null,
      isActive: true,
    },
  ],
  categories: [
    {
      name: 'Injectable Oils',
      slug: 'injectable-oils',
      description: 'Pharmaceutical-grade injectable products',
      isActive: true,
    },
    {
      name: 'Peptides',
      slug: 'peptides',
      description: 'Research peptides and growth factors',
      isActive: true,
    },
    {
      name: 'Oral Supplements',
      slug: 'oral-supplements',
      description: 'Oral performance supplements',
      isActive: true,
    },
  ],
};

async function seed() {
  try {
    console.log('Starting database seed...');

    // Insert brands and get their IDs
    console.log('Inserting brands...');
    const brandIds = {};
    for (const brand of seedData.brands) {
      try {
        const result = await db.insert(brands).values(brand);
        console.log(`✓ Inserted brand: ${brand.name}`);
      } catch (e) {
        console.log(`⚠ Brand already exists: ${brand.name}`);
      }
    }

    // Get brand IDs
    const brandResults = await db.select().from(brands);
    for (const brand of brandResults) {
      brandIds[brand.name] = brand.id;
    }
    console.log('Brand IDs:', brandIds);

    // Insert categories and get their IDs
    console.log('Inserting categories...');
    const categoryIds = {};
    for (const category of seedData.categories) {
      try {
        const result = await db.insert(categories).values(category);
        console.log(`✓ Inserted category: ${category.name}`);
      } catch (e) {
        console.log(`⚠ Category already exists: ${category.name}`);
      }
    }

    // Get category IDs
    const categoryResults = await db.select().from(categories);
    for (const category of categoryResults) {
      categoryIds[category.name] = category.id;
    }
    console.log('Category IDs:', categoryIds);

    // Now insert products with correct foreign key IDs
    const productsData = [
      // Keifei Pharmaceuticals - Injectable Oils
      {
        name: 'Deca 100 (Fast) NPP',
        slug: 'keifei-deca-100-fast-npp',
        description: 'Nandrolone Phenylpropionate - Fast-acting anabolic',
        sku: 'KEIFEI-DECA-100',
        price: '450.00',
        stockQuantity: 25,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Injectable Oils'],
        dosageInfo: '100mg',
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Deca 250 (Slow)',
        slug: 'keifei-deca-250-slow',
        description: 'Nadrolone Deconate - Slow-release anabolic',
        sku: 'KEIFEI-DECA-250',
        price: '520.00',
        stockQuantity: 30,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Injectable Oils'],
        dosageInfo: '250mg',
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Deca Blend 300 (mix)',
        slug: 'keifei-deca-blend-300',
        description: 'Nadrolone Decanoate, Nandrolone Undecoanate, Nadrolone Phenylpropionate',
        sku: 'KEIFEI-DECA-BLEND',
        price: '580.00',
        stockQuantity: 20,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Injectable Oils'],
        dosageInfo: '300mg',
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'Equipoise 250',
        slug: 'keifei-equipoise-250',
        description: 'Bolden Undeclynate - Versatile anabolic',
        sku: 'KEIFEI-EQUIPOISE-250',
        price: '480.00',
        stockQuantity: 28,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Injectable Oils'],
        dosageInfo: '250mg',
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Masteron P 100 (Fast)',
        slug: 'keifei-masteron-p-100',
        description: 'Drostanolone Propionate - Fast-acting hardening agent',
        sku: 'KEIFEI-MASTERON-P',
        price: '420.00',
        stockQuantity: 22,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Injectable Oils'],
        dosageInfo: '100mg',
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Ment 100',
        slug: 'keifei-ment-100',
        description: 'Trestolone - Powerful anabolic compound',
        sku: 'KEIFEI-MENT-100',
        price: '550.00',
        stockQuantity: 15,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Injectable Oils'],
        dosageInfo: '100mg',
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Test C 250',
        slug: 'keifei-test-c-250',
        description: 'Testosterone Cypionate - Long-acting testosterone',
        sku: 'KEIFEI-TEST-C-250',
        price: '380.00',
        stockQuantity: 40,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Injectable Oils'],
        dosageInfo: '250mg',
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'Test E 250',
        slug: 'keifei-test-e-250',
        description: 'Testosterone Enanthate - Standard testosterone ester',
        sku: 'KEIFEI-TEST-E-250',
        price: '360.00',
        stockQuantity: 45,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Injectable Oils'],
        dosageInfo: '250mg',
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'Tren A 100 (Fast)',
        slug: 'keifei-tren-a-100',
        description: 'Trenbolone Acetate - Fast-acting powerful anabolic',
        sku: 'KEIFEI-TREN-A-100',
        price: '520.00',
        stockQuantity: 18,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Injectable Oils'],
        dosageInfo: '100mg',
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Winstrol Inj 50',
        slug: 'keifei-winstrol-inj-50',
        description: 'Stanozolol - Cutting and hardening agent',
        sku: 'KEIFEI-WINSTROL-50',
        price: '420.00',
        stockQuantity: 20,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Injectable Oils'],
        dosageInfo: '50mg',
        isActive: true,
        isFeatured: false,
      },
      // Keifei Pharmaceuticals - Peptides
      {
        name: 'BPC-157',
        slug: 'keifei-bpc-157',
        description: 'Pentadecapeptide - Recovery and healing peptide',
        sku: 'KEIFEI-BPC-157',
        price: '280.00',
        stockQuantity: 35,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Peptides'],
        dosageInfo: '5mg',
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Growth Hormone - Keifeitropin',
        slug: 'keifei-growth-hormone',
        description: 'Recombinant Human Growth Hormone - Premium quality',
        sku: 'KEIFEI-HGH-KIT',
        price: '850.00',
        stockQuantity: 12,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Peptides'],
        dosageInfo: '100iu',
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'IGF1LR3',
        slug: 'keifei-igf1lr3',
        description: 'Long R3 IGF-1 - Muscle growth and recovery',
        sku: 'KEIFEI-IGF1LR3',
        price: '420.00',
        stockQuantity: 20,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Peptides'],
        dosageInfo: '100mcg',
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'TB 500',
        slug: 'keifei-tb-500',
        description: 'Thymosin Beta 4 - Tissue repair and recovery',
        sku: 'KEIFEI-TB500',
        price: '320.00',
        stockQuantity: 25,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Peptides'],
        dosageInfo: '5mg',
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Ipamorelin',
        slug: 'keifei-ipamorelin',
        description: 'Growth hormone secretagogue - Natural GH stimulation',
        sku: 'KEIFEI-IPAMORELIN',
        price: '380.00',
        stockQuantity: 28,
        brandId: brandIds['Keifei Pharmaceuticals'],
        categoryId: categoryIds['Peptides'],
        dosageInfo: '5mg',
        isActive: true,
        isFeatured: false,
      },
      // Ouroboros Labs - Peptides
      {
        name: 'Retatrutide 30mg (Not Mixed)',
        slug: 'ouroboros-retatrutide-30mg',
        description: 'LY-3437943 - Treat 2 diabetes and long-term weight management',
        sku: 'OUROBOROS-RETATRUTIDE',
        price: '1500.00',
        stockQuantity: 8,
        brandId: brandIds['Ouroboros Labs'],
        categoryId: categoryIds['Peptides'],
        dosageInfo: '30mg',
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'Tirzepatide 30mg (Not Mixed)',
        slug: 'ouroboros-tirzepatide-30mg',
        description: 'Tirzepatide - Treat 2 diabetes and long-term weight management',
        sku: 'OUROBOROS-TIRZEPATIDE',
        price: '1450.00',
        stockQuantity: 10,
        brandId: brandIds['Ouroboros Labs'],
        categoryId: categoryIds['Peptides'],
        dosageInfo: '30mg',
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'Semaglutide / Ozempic (Coming Soon)',
        slug: 'ouroboros-semaglutide',
        description: 'Semaglutide - Treat 2 diabetes and long-term weight management',
        sku: 'OUROBOROS-SEMAGLUTIDE',
        price: '850.00',
        stockQuantity: 0,
        brandId: brandIds['Ouroboros Labs'],
        categoryId: categoryIds['Peptides'],
        dosageInfo: '10mg',
        isActive: false,
        isFeatured: false,
      },
      {
        name: 'Wolverine Stack (TB500 10mg ,BPC-157 10mg)',
        slug: 'ouroboros-wolverine-stack',
        description: '10mg PL 14736, PL-10, Bepecin / 10mg Thymosin Beta 4',
        sku: 'OUROBOROS-WOLVERINE-STACK',
        price: '850.00',
        stockQuantity: 5,
        brandId: brandIds['Ouroboros Labs'],
        categoryId: categoryIds['Peptides'],
        dosageInfo: '20mg',
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'GHK - CU',
        slug: 'ouroboros-ghk-cu',
        description: 'Glycyl -L-histidyl -L-lysine, Copper - Skin and tissue repair',
        sku: 'OUROBOROS-GHK-CU',
        price: '500.00',
        stockQuantity: 15,
        brandId: brandIds['Ouroboros Labs'],
        categoryId: categoryIds['Peptides'],
        dosageInfo: '100mg',
        isActive: true,
        isFeatured: false,
      },
    ];

    console.log('Inserting products...');
    let insertedCount = 0;
    for (const product of productsData) {
      try {
        await db.insert(products).values(product);
        insertedCount++;
      } catch (e) {
        console.log(`⚠ Product already exists: ${product.name}`);
      }
    }

    console.log('✓ Database seed completed successfully!');
    console.log(`Inserted ${brandResults.length} brands`);
    console.log(`Inserted ${categoryResults.length} categories`);
    console.log(`Inserted ${insertedCount} products`);
    process.exit(0);
  } catch (error) {
    console.error('✗ Seed failed:', error);
    process.exit(1);
  }
}

seed();
