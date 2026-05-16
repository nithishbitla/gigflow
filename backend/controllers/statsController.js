const Lead = require('../models/Lead');

exports.getDashboardStats = async (_req, res) => {
  try {
    const [
      totalLeads,
      stageCounts,
      sourceCounts,
      recentLeads,
      avgFitScore,
    ] = await Promise.all([
      Lead.countDocuments({ isArchived: false }),

      Lead.aggregate([
        { $match: { isArchived: false } },
        { $group: { _id: '$stage', count: { $sum: 1 } } },
      ]),

      Lead.aggregate([
        { $match: { isArchived: false } },
        { $group: { _id: '$source', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),

      Lead.find({ isArchived: false })
        .sort({ createdAt: -1 })
        .limit(5)
        .select('name role stage fitScore createdAt'),

      Lead.aggregate([
        { $match: { isArchived: false } },
        { $group: { _id: null, avg: { $avg: '$fitScore' } } },
      ]),
    ]);

    // Leads in pipeline (not yet hired/rejected)
    const pipelineCount = stageCounts
      .filter(s => !['Hired', 'Rejected'].includes(s._id))
      .reduce((acc, s) => acc + s.count, 0);

    const hiredCount = stageCounts.find(s => s._id === 'Hired')?.count || 0;
    const interviewCount = stageCounts.find(s => s._id === 'Interview')?.count || 0;

    res.json({
      totalLeads,
      pipelineCount,
      hiredThisMonth: hiredCount,
      interviewCount,
      avgFitScore: Math.round(avgFitScore[0]?.avg || 0),
      stageCounts:  Object.fromEntries(stageCounts.map(s => [s._id, s.count])),
      sourceCounts: sourceCounts.map(s => ({ source: s._id, count: s.count })),
      recentLeads,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
