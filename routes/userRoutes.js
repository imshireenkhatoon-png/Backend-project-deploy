const express = require("express");
const User = require("../models/User");
const cacheMiddleware = require("../middleware/cacheMiddleware");

const router = express.Router();

router.get("/", cacheMiddleware, async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.name) {
      filter.name = { $regex: req.query.name, $options: "i" };
    }

    //  Run queries in parallel (FASTER)
    const [users, totalUsers] = await Promise.all([
      User.find(filter)
        .select("name email role") //  return only needed fields
        .skip(skip)
        .limit(limit)
        .lean(), // performance boost

      User.countDocuments(filter)
    ]);

    res.json({
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      users
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
