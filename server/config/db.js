const { Pool } = require('pg');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const { initialAdmin, initialProducts } = require('../database/seedData');

let dbDriver = 'postgres'; // 'postgres' or 'json'
let pgPool = null;
let jsonDb = {
  users: [],
  products: [],
  product_variants: [],
  orders: [],
  order_items: [],
  contact_inquiries: []
};

const jsonDbPath = path.join(__dirname, '../database/local_db.json');

// Initialize Database Connection
async function initDatabase() {
  const dbUrl = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/sab_chemicals';
  
  try {
    // Attempt PostgreSQL connection
    pgPool = new Pool({
      connectionString: dbUrl,
      connectionTimeoutMillis: 2000
    });

    const client = await pgPool.connect();
    console.log('✅ Connected successfully to PostgreSQL database!');
    client.release();
    dbDriver = 'postgres';
    await setupPostgresTables();
    await seedPostgresData();
  } catch (err) {
    console.warn('⚠️ PostgreSQL connection not active on localhost:5432. Active fallback to Pure JS DB store for local dev testing.');
    console.warn('   (Production deployment will connect seamlessly to PostgreSQL using DATABASE_URL)');
    
    dbDriver = 'json';
    loadJsonDb();
  }
}

// ---------------------------------------------------------------------------
// PostgreSQL Database Operations
// ---------------------------------------------------------------------------

async function setupPostgresTables() {
  const schemaPath = path.join(__dirname, '../database/schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');
  await pgPool.query(schemaSql);
}

async function seedPostgresData() {
  const userCheck = await pgPool.query('SELECT id FROM users WHERE email = $1', [initialAdmin.email]);
  if (userCheck.rows.length === 0) {
    const hashedPass = await bcrypt.hash(initialAdmin.password, 10);
    await pgPool.query(
      'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)',
      [initialAdmin.name, initialAdmin.email, hashedPass, initialAdmin.role]
    );
    console.log('✅ Default Admin user created (PostgreSQL)');
  }

  const prodCheck = await pgPool.query('SELECT COUNT(*) FROM products');
  if (parseInt(prodCheck.rows[0].count, 10) === 0) {
    console.log('🌱 Seeding products into PostgreSQL...');
    for (const p of initialProducts) {
      const res = await pgPool.query(
        `INSERT INTO products (name, slug, category, description, usage_instructions, safety_info, image_url, is_featured)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id`,
        [p.name, p.slug, p.category, p.description, p.usage_instructions, p.safety_info, p.image_url, p.is_featured]
      );
      const prodId = res.rows[0].id;
      for (const v of p.variants) {
        await pgPool.query(
          `INSERT INTO product_variants (product_id, size, price, stock, sku)
           VALUES ($1, $2, $3, $4, $5)`,
          [prodId, v.size, v.price, v.stock, v.sku]
        );
      }
    }
    console.log('✅ Seeded 11 product lines with variants (PostgreSQL)');
  }
}

// ---------------------------------------------------------------------------
// Pure JS Local JSON DB Operations
// ---------------------------------------------------------------------------

function loadJsonDb() {
  if (fs.existsSync(jsonDbPath)) {
    try {
      const raw = fs.readFileSync(jsonDbPath, 'utf8');
      jsonDb = JSON.parse(raw);
    } catch (e) {
      jsonDb = { users: [], products: [], product_variants: [], orders: [], order_items: [], contact_inquiries: [] };
    }
  }

  // Seed Admin if not exists
  if (!jsonDb.users.find(u => u.email === initialAdmin.email)) {
    const hashedPass = bcrypt.hashSync(initialAdmin.password, 10);
    jsonDb.users.push({
      id: 1,
      name: initialAdmin.name,
      email: initialAdmin.email,
      password_hash: hashedPass,
      role: initialAdmin.role,
      created_at: new Date().toISOString()
    });
  }

  // Seed Products if empty
  if (jsonDb.products.length === 0) {
    console.log('🌱 Seeding products into Pure JS local database...');
    let prodIdCounter = 1;
    let varIdCounter = 1;

    for (const p of initialProducts) {
      const prodId = prodIdCounter++;
      jsonDb.products.push({
        id: prodId,
        name: p.name,
        slug: p.slug,
        category: p.category,
        description: p.description,
        usage_instructions: p.usage_instructions,
        safety_info: p.safety_info,
        image_url: p.image_url,
        is_featured: p.is_featured ? 1 : 0,
        is_active: 1,
        created_at: new Date().toISOString()
      });

      for (const v of p.variants) {
        jsonDb.product_variants.push({
          id: varIdCounter++,
          product_id: prodId,
          size: v.size,
          price: v.price,
          stock: v.stock,
          sku: v.sku,
          created_at: new Date().toISOString()
        });
      }
    }
    saveJsonDb();
    console.log('✅ Seeded 11 product lines with variants (Pure JS DB)');
  }
}

function saveJsonDb() {
  fs.writeFileSync(jsonDbPath, JSON.stringify(jsonDb, null, 2), 'utf8');
}

// ---------------------------------------------------------------------------
// Unified DB Query Abstraction Layer
// ---------------------------------------------------------------------------

async function query(text, params = []) {
  if (dbDriver === 'postgres') {
    const res = await pgPool.query(text, params);
    return res.rows;
  } else {
    // Pure JS query parser for local fallback
    const trimmed = text.trim();

    if (trimmed.startsWith('SELECT * FROM users WHERE email =')) {
      const email = params[0];
      return jsonDb.users.filter(u => u.email === email);
    }

    if (trimmed.startsWith('SELECT * FROM products WHERE is_active = 1')) {
      let result = jsonDb.products.filter(p => p.is_active === 1);
      
      // Handle category filter
      if (text.includes('category =')) {
        const cat = params[0];
        result = result.filter(p => p.category === cat);
      }

      // flex search
      if (text.includes('LIKE')) {
        const term = params[params.length - 1].replace(/%/g, '').toLowerCase();
        result = result.filter(p => 
          p.name.toLowerCase().includes(term) || 
          p.description.toLowerCase().includes(term) || 
          p.category.toLowerCase().includes(term)
        );
      }

      if (text.includes('is_featured = 1')) {
        result = result.filter(p => p.is_featured === 1);
      }

      return result;
    }

    if (trimmed.startsWith('SELECT * FROM products WHERE id =')) {
      return jsonDb.products.filter(p => p.id === Number(params[0]));
    }

    if (trimmed.startsWith('SELECT * FROM products WHERE slug =')) {
      return jsonDb.products.filter(p => p.slug === params[0]);
    }

    if (trimmed.startsWith('SELECT COUNT(*) FROM products') || trimmed.startsWith('SELECT COUNT(*) as count FROM products')) {
      const count = jsonDb.products.filter(p => p.is_active === 1).length;
      return [{ count, COUNT: count }];
    }

    if (trimmed.startsWith('SELECT * FROM product_variants')) {
      if (params.length > 0) {
        return jsonDb.product_variants.filter(v => v.product_id === Number(params[0]));
      }
      return jsonDb.product_variants;
    }

    if (trimmed.startsWith('INSERT INTO products')) {
      const newId = jsonDb.products.length ? Math.max(...jsonDb.products.map(p => p.id)) + 1 : 1;
      const newProd = {
        id: newId,
        name: params[0],
        slug: params[1],
        category: params[2],
        description: params[3],
        usage_instructions: params[4],
        safety_info: params[5],
        image_url: params[6],
        is_featured: params[7],
        is_active: 1,
        created_at: new Date().toISOString()
      };
      jsonDb.products.push(newProd);
      saveJsonDb();
      return [{ id: newId }];
    }

    if (trimmed.startsWith('INSERT INTO product_variants')) {
      const newId = jsonDb.product_variants.length ? Math.max(...jsonDb.product_variants.map(v => v.id)) + 1 : 1;
      const newVar = {
        id: newId,
        product_id: params[0],
        size: params[1],
        price: params[2],
        stock: params[3],
        sku: params[4],
        created_at: new Date().toISOString()
      };
      jsonDb.product_variants.push(newVar);
      saveJsonDb();
      return [{ id: newId }];
    }

    if (trimmed.startsWith('UPDATE products SET')) {
      const prodId = params[8];
      const idx = jsonDb.products.findIndex(p => p.id === Number(prodId));
      if (idx !== -1) {
        jsonDb.products[idx] = {
          ...jsonDb.products[idx],
          name: params[0],
          slug: params[1],
          category: params[2],
          description: params[3],
          usage_instructions: params[4],
          safety_info: params[5],
          image_url: params[6],
          is_featured: params[7]
        };
        saveJsonDb();
      }
      return [{ affectedRows: 1 }];
    }

    if (trimmed.startsWith('DELETE FROM product_variants WHERE product_id =')) {
      jsonDb.product_variants = jsonDb.product_variants.filter(v => v.product_id !== Number(params[0]));
      saveJsonDb();
      return [{ affectedRows: 1 }];
    }

    if (trimmed.startsWith('DELETE FROM products WHERE id =')) {
      jsonDb.products = jsonDb.products.filter(p => p.id !== Number(params[0]));
      jsonDb.product_variants = jsonDb.product_variants.filter(v => v.product_id !== Number(params[0]));
      saveJsonDb();
      return [{ affectedRows: 1 }];
    }

    if (trimmed.startsWith('INSERT INTO orders')) {
      const newId = jsonDb.orders.length ? Math.max(...jsonDb.orders.map(o => o.id)) + 1 : 1;
      const newOrder = {
        id: newId,
        order_number: params[0],
        customer_name: params[1],
        customer_email: params[2],
        customer_phone: params[3],
        delivery_address: params[4],
        total_amount: params[5],
        status: params[6],
        payment_method: params[7],
        notes: params[8],
        created_at: new Date().toISOString()
      };
      jsonDb.orders.push(newOrder);
      saveJsonDb();
      return [{ id: newId }];
    }

    if (trimmed.startsWith('INSERT INTO order_items')) {
      const newId = jsonDb.order_items.length ? Math.max(...jsonDb.order_items.map(oi => oi.id)) + 1 : 1;
      const newItem = {
        id: newId,
        order_id: params[0],
        product_id: params[1],
        variant_id: params[2],
        product_name: params[3],
        size: params[4],
        quantity: params[5],
        unit_price: params[6],
        subtotal: params[7]
      };
      jsonDb.order_items.push(newItem);
      saveJsonDb();
      return [{ id: newId }];
    }

    if (trimmed.startsWith('SELECT * FROM orders')) {
      let res = [...jsonDb.orders];
      if (text.includes('WHERE status =')) {
        res = res.filter(o => o.status === params[0]);
      }
      res.sort((a, b) => b.id - a.id);
      return res;
    }

    if (trimmed.startsWith('SELECT * FROM order_items')) {
      return jsonDb.order_items;
    }

    if (trimmed.startsWith('UPDATE orders SET status =')) {
      const status = params[0];
      const orderId = params[1];
      const ord = jsonDb.orders.find(o => o.id === Number(orderId));
      if (ord) {
        ord.status = status;
        saveJsonDb();
      }
      return [{ affectedRows: 1 }];
    }

    if (trimmed.startsWith('INSERT INTO contact_inquiries')) {
      const newId = jsonDb.contact_inquiries.length ? Math.max(...jsonDb.contact_inquiries.map(c => c.id)) + 1 : 1;
      const newInq = {
        id: newId,
        name: params[0],
        email: params[1],
        phone: params[2],
        subject: params[3],
        message: params[4],
        status: params[5],
        created_at: new Date().toISOString()
      };
      jsonDb.contact_inquiries.push(newInq);
      saveJsonDb();
      return [{ id: newId }];
    }

    if (trimmed.startsWith('SELECT * FROM contact_inquiries')) {
      const res = [...jsonDb.contact_inquiries];
      res.sort((a, b) => b.id - a.id);
      return res;
    }

    if (trimmed.includes('COUNT(*) as count FROM orders')) {
      let count = jsonDb.orders.length;
      if (text.includes("status = 'Pending'")) {
        count = jsonDb.orders.filter(o => o.status === 'Pending').length;
      }
      return [{ count, COUNT: count }];
    }

    if (trimmed.includes('SUM(total_amount) as total FROM orders')) {
      const total = jsonDb.orders
        .filter(o => o.status !== 'Cancelled')
        .reduce((sum, o) => sum + Number(o.total_amount || 0), 0);
      return [{ total, TOTAL: total }];
    }

    if (trimmed.includes('COUNT(*) as count FROM contact_inquiries')) {
      const count = jsonDb.contact_inquiries.filter(c => c.status === 'Unread').length;
      return [{ count, COUNT: count }];
    }

    return [];
  }
}

function getDriver() {
  return dbDriver;
}

module.exports = { initDatabase, query, getDriver };
