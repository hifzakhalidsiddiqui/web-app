const express = require('express');
const router = express.Router();
const { query } = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

// Generate clean unique order reference
function generateOrderNumber() {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `SAB-ORD-${dateStr}-${randomSuffix}`;
}

// POST /api/orders (Submit Order Request & build WhatsApp pre-filled link)
router.post('/', async (req, res) => {
  try {
    const { customer_name, customer_email, customer_phone, delivery_address, items, payment_method, notes } = req.body;

    if (!customer_name || !customer_phone || !delivery_address || !items || !items.length) {
      return res.status(400).json({ success: false, message: 'Please provide customer name, phone number, address, and at least one product item.' });
    }

    const orderNumber = generateOrderNumber();
    
    // Calculate total amount
    let grandTotal = 0;
    const itemsToInsert = [];

    for (const item of items) {
      const qty = Number(item.quantity) || 1;
      const unitPrice = Number(item.price) || 0;
      const subtotal = qty * unitPrice;
      grandTotal += subtotal;

      itemsToInsert.push({
        product_id: item.product_id || null,
        variant_id: item.variant_id || null,
        product_name: item.product_name,
        size: item.size,
        quantity: qty,
        unit_price: unitPrice,
        subtotal
      });
    }

    // Insert main order record into database
    const orderRes = await query(
      `INSERT INTO orders (order_number, customer_name, customer_email, customer_phone, delivery_address, total_amount, status, payment_method, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id`,
      [
        orderNumber,
        customer_name.trim(),
        (customer_email || '').trim(),
        customer_phone.trim(),
        delivery_address.trim(),
        grandTotal,
        'Pending',
        payment_method || 'Cash on Delivery',
        (notes || '').trim()
      ]
    );

    const orderId = orderRes[0].id;

    // Insert order items
    for (const item of itemsToInsert) {
      await query(
        `INSERT INTO order_items (order_id, product_id, variant_id, product_name, size, quantity, unit_price, subtotal)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [orderId, item.product_id, item.variant_id, item.product_name, item.size, item.quantity, item.unit_price, item.subtotal]
      );
    }

    // Build pre-formatted WhatsApp text message for instant checkout
    const companyPhone = process.env.WHATSAPP_PHONE || '923001234567'; // Corporate WhatsApp line
    let waText = `🛒 *NEW ORDER REQUEST - SAB CHEMICALS*\n\n`;
    waText += `📌 *Order Reference:* ${orderNumber}\n`;
    waText += `👤 *Customer Name:* ${customer_name}\n`;
    waText += `📞 *Phone:* ${customer_phone}\n`;
    waText += `📍 *Delivery Address:* ${delivery_address}\n`;
    if (customer_email) waText += `✉️ *Email:* ${customer_email}\n`;
    waText += `💳 *Payment Method:* ${payment_method || 'Cash on Delivery'}\n\n`;

    waText += `📦 *ORDER ITEMS:*\n`;
    itemsToInsert.forEach((item, index) => {
      waText += `${index + 1}. *${item.product_name}* (${item.size}) - Qty: ${item.quantity} × Rs. ${item.unit_price.toLocaleString()} = *Rs. ${item.subtotal.toLocaleString()}*\n`;
    });

    waText += `\n💰 *TOTAL AMOUNT:* *Rs. ${grandTotal.toLocaleString()}*\n`;
    if (notes) waText += `📝 *Notes:* ${notes}\n`;
    waText += `\nThank you for choosing Siddiqui & Brothers Chemicals! Please confirm my order.`;

    const encodedText = encodeURIComponent(waText);
    const whatsappUrl = `https://wa.me/${companyPhone}?text=${encodedText}`;

    res.status(201).json({
      success: true,
      message: 'Order request submitted successfully!',
      order: {
        id: orderId,
        order_number: orderNumber,
        total_amount: grandTotal,
        status: 'Pending'
      },
      whatsappUrl
    });

  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ success: false, message: 'Failed to process order request.' });
  }
});

// GET /api/orders (Admin list all orders with items)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { status } = req.query;
    let sql = 'SELECT * FROM orders';
    const params = [];

    if (status && status !== 'All') {
      params.push(status);
      sql += ' WHERE status = $1';
    }

    sql += ' ORDER BY id DESC';

    const orders = await query(sql, params);
    const items = await query('SELECT * FROM order_items');

    const ordersWithItems = orders.map(ord => ({
      ...ord,
      items: items.filter(it => it.order_id === ord.id)
    }));

    res.json({
      success: true,
      count: ordersWithItems.length,
      data: ordersWithItems
    });
  } catch (error) {
    console.error('Error fetching admin orders:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch orders.' });
  }
});

// PATCH /api/orders/:id/status (Admin update status)
router.patch('/:id/status', authenticateToken, async (req, res) => {
  try {
    const orderId = Number(req.params.id);
    const { status } = req.body;

    const validStatuses = ['Pending', 'Processing', 'Completed', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }

    await query('UPDATE orders SET status = $1 WHERE id = $2', [status, orderId]);

    res.json({ success: true, message: `Order status updated to ${status}.` });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ success: false, message: 'Failed to update order status.' });
  }
});

module.exports = router;
