const express = require('express');
const router = express.Router();
const { query } = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

// POST /api/contact (Public submit inquiry)
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, subject, and message are required.' });
    }

    await query(
      `INSERT INTO contact_inquiries (name, email, phone, subject, message, status)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [name.trim(), email.trim(), (phone || '').trim(), subject.trim(), message.trim(), 'Unread']
    );

    res.status(201).json({
      success: true,
      message: 'Thank you for contacting SAB Chemicals! Our technical team will get back to you shortly.'
    });
  } catch (error) {
    console.error('Error submitting contact form:', error);
    res.status(500).json({ success: false, message: 'Failed to submit inquiry.' });
  }
});

// GET /api/contact (Admin list inquiries)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const inquiries = await query('SELECT * FROM contact_inquiries ORDER BY id DESC');
    res.json({ success: true, count: inquiries.length, data: inquiries });
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch inquiries.' });
  }
});

module.exports = router;
