const Comment = require("../models/Comment");

const User = require("../models/User");

// =========================
// GET COMMENTS
// =========================
const getComments = async (req, res) => {

  try {

    const comments = await Comment.find({
      post: req.params.postId
    }).sort({ createdAt: 1 });

    res.json(comments);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// ADD COMMENT
// =========================
const addComment = async (req, res) => {

  try {

    const { text } = req.body;

    const currentUser =
      await User.findById(req.user);

    const displayName =
      currentUser.revealIdentity
        ? currentUser.username
        : currentUser.anonymousName;

    const comment =
      await Comment.create({

        post: req.params.postId,

        user: req.user,

        displayName,

        text

      });

    res.status(201).json(comment);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// DELETE COMMENT
// =========================
const deleteComment = async (req, res) => {

  try {

    await Comment.findByIdAndDelete(
      req.params.commentId
    );

    res.json({
      msg: "Comment deleted"
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

module.exports = {
  getComments,
  addComment,
  deleteComment
};