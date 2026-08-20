const express = require('express');
const router = express.Router();
const { query } = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

// GET /api/stats (Admin overview stats)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const totalOrdersRes = await query('SELECT COUNT(*) as count FROM orders');
    const totalOrders = Number(totalOrdersRes[0]?.count || totalOrdersRes[0]?.COUNT || 0);

    const pendingOrdersRes = await query("SELECT COUNT(*) as count FROM orders WHERE status = 'Pending'");
    const pendingOrders = Number(pendingOrdersRes[0]?.count || pendingOrdersRes[0]?.COUNT || 0);

    const totalProductsRes = await query('SELECT COUNT(*) as count FROM products WHERE is_active = 1');
    const totalProducts = Number(totalProductsRes[0]?.count || totalProductsRes[0]?.COUNT || 0);

    const revenueRes = await query("SELECT SUM(total_amount) as total FROM orders WHERE status != 'Cancelled'");
    const totalRevenue = Number(revenueRes[0]?.total || revenueRes[0]?.TOTAL || 0);

    const recentOrders = await query('SELECT * FROM orders ORDER BY id DESC LIMIT 5');
    const unreadInquiriesRes = await query("SELECT COUNT(*) as count FROM contact_inquiries WHERE status = 'Unread'");
    const unreadInquiries = Number(unreadInquiriesRes[0]?.count || unreadInquiriesRes[0]?.COUNT || 0);

    res.json({
      success: true,
      stats: {
        totalOrders,
        pendingOrders,
        totalProducts,
        totalRevenue,
        unreadInquiries,
        recentOrders
      }
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch dashboard stats.' });
  }
});

module.exports = router;
