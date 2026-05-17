const express = require("express");

const router = express.Router();

const authMiddleware =
  require("../middleware/authMiddleware");

const {

  createJournal,

  getJournals,

  deleteJournal

} = require(
  "../controllers/journalController"
);

// CREATE JOURNAL
router.post(
  "/",
  authMiddleware,
  createJournal
);

// GET JOURNALS
router.get(
  "/",
  authMiddleware,
  getJournals
);

// DELETE JOURNAL
router.delete(
  "/:id",
  authMiddleware,
  deleteJournal
);

module.exports = router;