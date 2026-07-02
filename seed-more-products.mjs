import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';

const DATABASE_URL = process.env.DATABASE_URL;

async function seedMoreProducts() {
  if (!DATABASE_URL) {
    console.error('DATABASE_URL not set');
    process.exit(1);
  }

  const connection = await mysql.createConnection(DATABASE_URL);
  const db = drizzle(connection);

  try {
    console.log('🌱 Seeding additional products...');

    // Additional products - using direct SQL to avoid import issues
    const additionalProducts = [
      // Cooper Pharmaceuticals - Injectables
      { name: 'Sustanon 250', sku: 'COOP-SUST-250', price: 450, category: 'injectables', brand: 'cooper-pharmaceuticals', stock: 50 },
      { name: 'Trenbolone Acetate 100', sku: 'COOP-TREN-100', price: 520, category: 'injectables', brand: 'cooper-pharmaceuticals', stock: 40 },
      { name: 'Boldenone Undecylenate 300', sku: 'COOP-BOLD-300', price: 480, category: 'injectables', brand: 'cooper-pharmaceuticals', stock: 45 },
      
      // Nova Labs - Orals
      { name: 'Oxandrolone 50mg', sku: 'NOVA-OXA-50', price: 380, category: 'orals', brand: 'nova-labs', stock: 60 },
      { name: 'Stanozolol 10mg', sku: 'NOVA-STAN-10', price: 320, category: 'orals', brand: 'nova-labs', stock: 75 },
      { name: 'Methandienone 10mg', sku: 'NOVA-METH-10', price: 280, category: 'orals', brand: 'nova-labs', stock: 80 },
      
      // HD Labs - SARMs
      { name: 'Ostarine MK-2866 25mg', sku: 'HD-OST-25', price: 290, category: 'sarms', brand: 'hd-labs', stock: 55 },
      { name: 'Ligandrol LGD-4033 10mg', sku: 'HD-LGD-10', price: 350, category: 'sarms', brand: 'hd-labs', stock: 50 },
      { name: 'Cardarine GW-501516 20mg', sku: 'HD-CARD-20', price: 310, category: 'sarms', brand: 'hd-labs', stock: 45 },
      
      // UPA Labs - Peptides
      { name: 'Ipamorelin 5mg', sku: 'UPA-IPAM-5', price: 180, category: 'peptides', brand: 'upa-labs', stock: 70 },
      { name: 'Sermorelin 5mg', sku: 'UPA-SERM-5', price: 175, category: 'peptides', brand: 'upa-labs', stock: 65 },
      { name: 'GHRP-6 5mg', sku: 'UPA-GHRP6-5', price: 165, category: 'peptides', brand: 'upa-labs', stock: 60 },
      
      // More Keifei products
      { name: 'Testosterone Propionate 100', sku: 'KEIF-TEST-PROP-100', price: 420, category: 'injectables', brand: 'keifei-pharma', stock: 55 },
      { name: 'Nandrolone Decanoate 300', sku: 'KEIF-NAND-300', price: 490, category: 'injectables', brand: 'keifei-pharma', stock: 50 },
      { name: 'Trenbolone Enanthate 200', sku: 'KEIF-TREN-E-200', price: 530, category: 'injectables', brand: 'keifei-pharma', stock: 40 },
    ];

    for (const prod of additionalProducts) {
      try {
        // Get category ID
        const [catResult] = await connection.execute(
          'SELECT id FROM categories WHERE slug = ?',
          [prod.category]
        );
        const categoryId = catResult[0]?.id;

        // Get brand ID
        const [brandResult] = await connection.execute(
          'SELECT id FROM brands WHERE slug = ?',
          [prod.brand]
        );
        const brandId = brandResult[0]?.id;

        if (!categoryId || !brandId) {
          console.warn(`⚠️  Skipping ${prod.name} - missing category or brand`);
          continue;
        }

        // Insert product
        await connection.execute(
          `INSERT INTO products (name, slug, sku, price, stockQuantity, categoryId, brandId, isActive, isFeatured) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            prod.name,
            prod.sku.toLowerCase().replace(/_/g, '-'),
            prod.sku,
            prod.price.toString(),
            prod.stock,
            categoryId,
            brandId,
            true,
            Math.random() > 0.7 ? 1 : 0
          ]
        );
        console.log(`✅ Added: ${prod.name}`);
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
          console.log(`⏭️  Skipped (exists): ${prod.name}`);
        } else {
          console.error(`❌ Error adding ${prod.name}:`, error.message);
        }
      }
    }

    console.log('✅ Seeding complete!');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

seedMoreProducts();
