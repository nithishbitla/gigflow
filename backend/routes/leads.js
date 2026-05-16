const express = require('express');
const router  = express.Router();
const { protect } = require('../middleware/auth');
const {
  getLeads, createLead, getLead,
  updateLead, deleteLead, updateStage, addNote,
} = require('../controllers/leadsController');

router.use(protect);

router.route('/')
  .get(getLeads)
  .post(createLead);

router.route('/:id')
  .get(getLead)
  .put(updateLead)
  .delete(deleteLead);

router.patch('/:id/stage', updateStage);
router.post('/:id/notes', addNote);

module.exports = router;
