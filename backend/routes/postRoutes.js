const express = require("express");

const router = express.Router();

const {

  createPost,

  getPosts,

  deletePost,

  toggleLike

} = require("../controllers/postController");

const authMiddleware = require("../middleware/authMiddleware");

// GET POSTS
router.get(
  "/",
  authMiddleware,
  getPosts
);

// CREATE POST
router.post(
  "/",
  authMiddleware,
  createPost
);

// DELETE POST
router.delete(
  "/:id",
  authMiddleware,
  deletePost
);

// LIKE / UNLIKE
router.put(
  "/like/:postId",
  authMiddleware,
  toggleLike
);

module.exports = router;