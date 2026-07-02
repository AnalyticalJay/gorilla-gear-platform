import mysql from 'mysql2/promise';

const DATABASE_URL = process.env.DATABASE_URL;

async function seedAllProducts() {
  if (!DATABASE_URL) {
    console.error('DATABASE_URL not set');
    process.exit(1);
  }

  const connection = await mysql.createConnection(DATABASE_URL);

  try {
    console.log('🌱 Seeding comprehensive product database...\n');

    // Get all brands and categories
    const [brands] = await connection.execute('SELECT id, slug FROM brands');
    const [categories] = await connection.execute('SELECT id, slug FROM categories');

    const brandMap = {};
    brands.forEach(b => {
      brandMap[b.slug] = b.id;
    });

    const categoryMap = {};
    categories.forEach(c => {
      categoryMap[c.slug] = c.id;
    });

    console.log(`Found ${brands.length} brands and ${categories.length} categories\n`);

    // Comprehensive product list
    const products = [
      // Keifei Pharmaceuticals - Injectable Oils
      { name: 'Testosterone Enanthate 250', sku: 'KEIF-TEST-E-250', price: 450, category: 'injectable-oils', brand: 'keifei-pharmaceuticals', stock: 50 },
      { name: 'Nandrolone Decanoate 250', sku: 'KEIF-NAND-250', price: 480, category: 'injectable-oils', brand: 'keifei-pharmaceuticals', stock: 45 },
      { name: 'Trenbolone Enanthate 200', sku: 'KEIF-TREN-E-200', price: 530, category: 'injectable-oils', brand: 'keifei-pharmaceuticals', stock: 40 },
      { name: 'Boldenone Undecylenate 300', sku: 'KEIF-BOLD-300', price: 490, category: 'injectable-oils', brand: 'keifei-pharmaceuticals', stock: 45 },
      { name: 'Testosterone Propionate 100', sku: 'KEIF-TEST-PROP-100', price: 420, category: 'injectable-oils', brand: 'keifei-pharmaceuticals', stock: 55 },
      
      // Keifei Pharmaceuticals - Peptides
      { name: 'Growth Hormone 100iu', sku: 'KEIF-GH-100', price: 850, category: 'peptides', brand: 'keifei-pharmaceuticals', stock: 30 },
      { name: 'Retatrutide 30mg', sku: 'KEIF-RETA-30', price: 1500, category: 'peptides', brand: 'keifei-pharmaceuticals', stock: 25 },
      { name: 'Semaglutide 5mg', sku: 'KEIF-SEMA-5', price: 1200, category: 'peptides', brand: 'keifei-pharmaceuticals', stock: 20 },
      { name: 'Tirzepatide 10mg', sku: 'KEIF-TIRZ-10', price: 1100, category: 'peptides', brand: 'keifei-pharmaceuticals', stock: 22 },
      { name: 'BPC-157 10mg', sku: 'KEIF-BPC-10', price: 280, category: 'peptides', brand: 'keifei-pharmaceuticals', stock: 40 },

      // Ouroboros Labs - Injectable Oils
      { name: 'Deca Blend 300', sku: 'OURO-DECA-300', price: 520, category: 'injectable-oils', brand: 'ouroboros-labs', stock: 50 },
      { name: 'Test Blend 450', sku: 'OURO-TEST-450', price: 480, category: 'injectable-oils', brand: 'ouroboros-labs', stock: 48 },
      { name: 'Tren Mix 200', sku: 'OURO-TREN-200', price: 550, category: 'injectable-oils', brand: 'ouroboros-labs', stock: 35 },
      { name: 'Mast Propionate 100', sku: 'OURO-MAST-100', price: 420, category: 'injectable-oils', brand: 'ouroboros-labs', stock: 42 },
      { name: 'Eq 300', sku: 'OURO-EQ-300', price: 490, category: 'injectable-oils', brand: 'ouroboros-labs', stock: 46 },

      // Ouroboros Labs - Peptides
      { name: 'Retatrutide 30mg', sku: 'OURO-RETA-30', price: 1450, category: 'peptides', brand: 'ouroboros-labs', stock: 28 },
      { name: 'Semaglutide 5mg', sku: 'OURO-SEMA-5', price: 1150, category: 'peptides', brand: 'ouroboros-labs', stock: 24 },
      { name: 'TB-500 5mg', sku: 'OURO-TB500-5', price: 320, category: 'peptides', brand: 'ouroboros-labs', stock: 38 },
      { name: 'Ipamorelin 5mg', sku: 'OURO-IPAM-5', price: 180, category: 'peptides', brand: 'ouroboros-labs', stock: 50 },
      { name: 'Sermorelin 5mg', sku: 'OURO-SERM-5', price: 175, category: 'peptides', brand: 'ouroboros-labs', stock: 48 },

      // Cooper Pharmaceuticals - Oral Supplements
      { name: 'Oxandrolone 50mg', sku: 'COOP-OXA-50', price: 380, category: 'oral-supplements', brand: 'cooper-pharmaceuticals', stock: 60 },
      { name: 'Stanozolol 10mg', sku: 'COOP-STAN-10', price: 320, category: 'oral-supplements', brand: 'cooper-pharmaceuticals', stock: 75 },
      { name: 'Methandienone 10mg', sku: 'COOP-METH-10', price: 280, category: 'oral-supplements', brand: 'cooper-pharmaceuticals', stock: 80 },
      { name: 'Turinabol 10mg', sku: 'COOP-TURI-10', price: 350, category: 'oral-supplements', brand: 'cooper-pharmaceuticals', stock: 70 },
      { name: 'Winstrol 50mg', sku: 'COOP-WINS-50', price: 390, category: 'oral-supplements', brand: 'cooper-pharmaceuticals', stock: 65 },

      // Nova Labs - SARMs
      { name: 'Ostarine MK-2866 25mg', sku: 'NOVA-OST-25', price: 290, category: 'sarms', brand: 'nova-labs', stock: 55 },
      { name: 'Ligandrol LGD-4033 10mg', sku: 'NOVA-LGD-10', price: 350, category: 'sarms', brand: 'nova-labs', stock: 50 },
      { name: 'Cardarine GW-501516 20mg', sku: 'NOVA-CARD-20', price: 310, category: 'sarms', brand: 'nova-labs', stock: 45 },
      { name: 'RAD-140 Testolone 10mg', sku: 'NOVA-RAD-10', price: 380, category: 'sarms', brand: 'nova-labs', stock: 42 },
      { name: 'YK-11 5mg', sku: 'NOVA-YK11-5', price: 420, category: 'sarms', brand: 'nova-labs', stock: 38 },

      // HD Labs - SARMs
      { name: 'Ostarine MK-2866 25mg', sku: 'HD-OST-25', price: 280, category: 'sarms', brand: 'hd-labs', stock: 60 },
      { name: 'Ligandrol LGD-4033 10mg', sku: 'HD-LGD-10', price: 340, category: 'sarms', brand: 'hd-labs', stock: 55 },
      { name: 'Cardarine GW-501516 20mg', sku: 'HD-CARD-20', price: 300, category: 'sarms', brand: 'hd-labs', stock: 50 },
      { name: 'SR-9009 Stenabolic 10mg', sku: 'HD-SR9009-10', price: 320, category: 'sarms', brand: 'hd-labs', stock: 48 },
      { name: 'MK-677 Ibutamoren 25mg', sku: 'HD-MK677-25', price: 280, category: 'sarms', brand: 'hd-labs', stock: 52 },

      // UPA Labs - Peptides
      { name: 'Ipamorelin 5mg', sku: 'UPA-IPAM-5', price: 170, category: 'peptides', brand: 'upa-labs', stock: 70 },
      { name: 'Sermorelin 5mg', sku: 'UPA-SERM-5', price: 165, category: 'peptides', brand: 'upa-labs', stock: 65 },
      { name: 'GHRP-6 5mg', sku: 'UPA-GHRP6-5', price: 155, category: 'peptides', brand: 'upa-labs', stock: 60 },
      { name: 'CJC-1295 2mg', sku: 'UPA-CJC-2', price: 190, category: 'peptides', brand: 'upa-labs', stock: 55 },
      { name: 'Hexarelin 2mg', sku: 'UPA-HEX-2', price: 210, category: 'peptides', brand: 'upa-labs', stock: 50 },

      // UPA Labs - Other
      { name: 'Melanotan II 10mg', sku: 'UPA-MT2-10', price: 120, category: 'other', brand: 'upa-labs', stock: 80 },
      { name: 'Bremelanotide 10mg', sku: 'UPA-BREM-10', price: 150, category: 'other', brand: 'upa-labs', stock: 70 },
    ];

    let added = 0;
    let skipped = 0;

    for (const prod of products) {
      const categoryId = categoryMap[prod.category];
      const brandId = brandMap[prod.brand];

      if (!categoryId || !brandId) {
        console.warn(`⚠️  Skipping ${prod.name} - missing category (${prod.category}) or brand (${prod.brand})`);
        skipped++;
        continue;
      }

      try {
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
        console.log(`✅ Added: ${prod.name} (${prod.sku}) - R${prod.price}`);
        added++;
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
          console.log(`⏭️  Skipped (exists): ${prod.name}`);
          skipped++;
        } else {
          console.error(`❌ Error adding ${prod.name}:`, error.message);
          skipped++;
        }
      }
    }

    console.log(`\n✅ Seeding complete!`);
    console.log(`📊 Summary: ${added} products added, ${skipped} skipped`);
    
    // Get final count
    const [result] = await connection.execute('SELECT COUNT(*) as total FROM products');
    console.log(`📈 Total products in database: ${result[0].total}`);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

seedAllProducts();
