import Vulnerability from "../models/vulnerability.model.js";


export const getAllVulns = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const data = await Vulnerability.find()
            .sort({ published: -1 })
            .skip(skip)
            .limit(limit)
            .lean();

        const total = await Vulnerability.countDocuments();
        res.json({
            data,
            totalRecords: total, 
            totalPages: Math.ceil(total / limit),
            currentPage: page
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Severity Trends over Months
export const getSeverityTrends = async (req, res) => {
  try {
    const trends = await Vulnerability.aggregate([
      {
        $group: {
          _id: {
            month: { $month: { $toDate: "$published" } },
            year: { $year: { $toDate: "$published" } },
            severity: "$database_specific.severity"
          },
          count: { $sum: 1 },
          exampleSoftware: { $first: { $arrayElemAt: ["$affected.package.name", 0] } }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);
    res.json(trends);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSeverityRecords = async(req, res) => {
    try {
        const records = await Vulnerability.aggregate([
            {
                $project: {
                    id: 1,
                    summary: 1,
                    published: 1,
                    modified: 1,
                    aliases: 1,
                    severity: 1,
                    "database_specific.severity": 1,
                    "database_specific.cwe_ids": 1,
                    affected: 1,
                    references: 1
                }
            }
        ]).limit(10)
        res.json(records)

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}