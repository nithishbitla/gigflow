const express = require('express');
const router  = express.Router();
const { protect } = require('../middleware/auth');

const STAGES = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected'];
router.get('/', protect, (_req, res) => res.json({ stages: STAGES }));

module.exports = router;
