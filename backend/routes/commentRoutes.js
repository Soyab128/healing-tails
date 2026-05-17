const express = require("express");

const router = express.Router();

const authMiddleware =
  require("../middleware/authMiddleware");

const {

  getComments,

  addComment,

  deleteComment

} = require(
  "../controllers/commentController"
);

// GET COMMENTS
router.get(
  "/:postId",
  authMiddleware,
  getComments
);

// ADD COMMENT
router.post(
  "/:postId",
  authMiddleware,
  addComment
);

// DELETE COMMENT
router.delete(
  "/:commentId",
  authMiddleware,
  deleteComment
);

module.exports = router;