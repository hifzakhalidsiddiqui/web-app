const express = require('express');
const router = express.Router();
const { query } = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

// Helper to generate clean slug
function slugify(text) {
  return text.toString().toLowerCase().trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}

// GET /api/products (Public catalog with search, filtering)
router.get('/', async (req, res) => {
  try {
    const { category, search, featured } = req.query;

    let sql = 'SELECT * FROM products WHERE is_active = 1'; // SQLite / PG compatible
    const params = [];

    if (category && category !== 'All') {
      params.push(category);
      sql += ` AND category = $${params.length}`;
    }

    if (featured === 'true') {
      sql += ` AND is_featured = 1`;
    }

    if (search) {
      params.push(`%${search.trim()}%`);
      sql += ` AND (name LIKE $${params.length} OR description LIKE $${params.length} OR category LIKE $${params.length})`;
    }

    sql += ' ORDER BY id ASC';

    const products = await query(sql, params);

    // Fetch variants for all products
    const variants = await query('SELECT * FROM product_variants ORDER BY price ASC');

    // Group variants under each product
    const productsWithVariants = products.map(product => {
      const prodVariants = variants.filter(v => v.product_id === product.id);
      
      // Calculate min and max price
      const prices = prodVariants.map(v => Number(v.price));
      const minPrice = prices.length ? Math.min(...prices) : 0;
      const maxPrice = prices.length ? Math.max(...prices) : 0;

      return {
        ...product,
        min_price: minPrice,
        max_price: maxPrice,
        variants: prodVariants
      };
    });

    res.json({
      success: true,
      count: productsWithVariants.length,
      data: productsWithVariants
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch products.' });
  }
});

// GET /api/products/:idOrSlug (Single product detail)
router.get('/:idOrSlug', async (req, res) => {
  try {
    const { idOrSlug } = req.params;
    let products;

    if (!isNaN(idOrSlug)) {
      products = await query('SELECT * FROM products WHERE id = $1', [Number(idOrSlug)]);
    } else {
      products = await query('SELECT * FROM products WHERE slug = $1', [idOrSlug]);
    }

    if (!products.length) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const product = products[0];
    const variants = await query('SELECT * FROM product_variants WHERE product_id = $1 ORDER BY price ASC', [product.id]);

    res.json({
      success: true,
      data: {
        ...product,
        variants
      }
    });
  } catch (error) {
    console.error('Error fetching product details:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch product details.' });
  }
});

// POST /api/products (Admin create product)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, category, description, usage_instructions, safety_info, image_url, is_featured, variants } = req.body;

    if (!name || !category || !description || !variants || !variants.length) {
      return res.status(400).json({ success: false, message: 'Missing required product fields or size variants.' });
    }

    const slug = slugify(name);

    const inserted = await query(
      `INSERT INTO products (name, slug, category, description, usage_instructions, safety_info, image_url, is_featured)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id`,
      [name, slug, category, description, usage_instructions || '', safety_info || '', image_url || '/images/products/default.png', is_featured ? 1 : 0]
    );

    const productId = inserted[0].id;

    for (const v of variants) {
      await query(
        `INSERT INTO product_variants (product_id, size, price, stock, sku)
         VALUES ($1, $2, $3, $4, $5)`,
        [productId, v.size, v.price, v.stock || 100, v.sku || `SAB-${slug.substring(0, 3).toUpperCase()}-${v.size.replace(/\s+/g, '')}`]
      );
    }

    res.status(201).json({ success: true, message: 'Product created successfully', productId });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ success: false, message: 'Failed to create product.' });
  }
});

// PUT /api/products/:id (Admin update product)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const productId = Number(req.params.id);
    const { name, category, description, usage_instructions, safety_info, image_url, is_featured, variants } = req.body;

    const slug = slugify(name);

    await query(
      `UPDATE products SET name = $1, slug = $2, category = $3, description = $4, usage_instructions = $5, safety_info = $6, image_url = $7, is_featured = $8 WHERE id = $9`,
      [name, slug, category, description, usage_instructions, safety_info, image_url, is_featured ? 1 : 0, productId]
    );

    if (variants && variants.length) {
      // Refresh variants
      await query('DELETE FROM product_variants WHERE product_id = $1', [productId]);
      for (const v of variants) {
        await query(
          `INSERT INTO product_variants (product_id, size, price, stock, sku)
           VALUES ($1, $2, $3, $4, $5)`,
          [productId, v.size, v.price, v.stock || 100, v.sku || `SAB-${slug.substring(0, 3).toUpperCase()}-${v.size.replace(/\s+/g, '')}`]
        );
      }
    }

    res.json({ success: true, message: 'Product updated successfully.' });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ success: false, message: 'Failed to update product.' });
  }
});

// DELETE /api/products/:id (Admin delete product)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const productId = Number(req.params.id);
    await query('DELETE FROM products WHERE id = $1', [productId]);
    res.json({ success: true, message: 'Product deleted successfully.' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ success: false, message: 'Failed to delete product.' });
  }
});

module.exports = router;
