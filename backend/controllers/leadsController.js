const Lead = require('../models/Lead');

// GET /api/leads
exports.getLeads = async (req, res) => {
  try {
    const {
      stage, source, search, tag,
      page = 1, limit = 20,
      sortBy = 'createdAt', order = 'desc',
    } = req.query;

    const filter = { isArchived: false };
    if (stage)  filter.stage  = stage;
    if (source) filter.source = source;
    if (tag)    filter.tags   = tag;
    if (search) filter.$text  = { $search: search };

    const skip  = (Number(page) - 1) * Number(limit);
    const sort  = { [sortBy]: order === 'asc' ? 1 : -1 };

    const [leads, total] = await Promise.all([
      Lead.find(filter).sort(sort).skip(skip).limit(Number(limit))
          .populate('assignedTo', 'name email'),
      Lead.countDocuments(filter),
    ]);

    res.json({ leads, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/leads
exports.createLead = async (req, res) => {
  try {
    const lead = await Lead.create({ ...req.body, assignedTo: req.user._id });
    res.status(201).json({ lead });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET /api/leads/:id
exports.getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id)
      .populate('assignedTo', 'name email')
      .populate('notes.createdBy', 'name');
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json({ lead });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/leads/:id
exports.updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json({ lead });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE /api/leads/:id  (soft delete)
exports.deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, { isArchived: true }, { new: true });
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json({ message: 'Lead archived', lead });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH /api/leads/:id/stage  — move stage with history log
exports.updateStage = async (req, res) => {
  try {
    const { stage } = req.body;
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    lead.stageHistory.push({ from: lead.stage, to: stage, changedBy: req.user._id });
    lead.stage = stage;
    await lead.save();
    res.json({ lead });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// POST /api/leads/:id/notes
exports.addNote = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: 'Note text required' });

    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    lead.notes.push({ text, createdBy: req.user._id });
    await lead.save();
    res.status(201).json({ notes: lead.notes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
