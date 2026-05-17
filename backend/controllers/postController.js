const User = require("../models/User");
const Post = require("../models/Post");

// =========================
// GET POSTS
// =========================
const getPosts = async (req, res) => {

  try {

    const posts = await Post.find().sort({
      createdAt: -1
    });

    res.json(posts);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// CREATE POST
// =========================
const createPost = async (req, res) => {

  try {

    const { content, space } = req.body;

    const currentUser = await User.findById(req.user);

const displayName =
  currentUser.revealIdentity
    ? currentUser.username
    : currentUser.anonymousName;

const post = await Post.create({

  user: req.user,

  displayName,

  content,

  space

});

    res.status(201).json(post);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// DELETE POST
// =========================
const deletePost = async (req, res) => {

  try {

    await Post.findByIdAndDelete(req.params.id);

    res.json({
      msg: "Post deleted"
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// LIKE / UNLIKE POST
// =========================
const toggleLike = async (req, res) => {

  try {

    const post =
      await Post.findById(req.params.postId);

    if (!post) {

      return res.status(404).json({
        msg: "Post not found"
      });

    }

    const alreadyLiked =
      post.likes.includes(req.user);

    if (alreadyLiked) {

      post.likes =
        post.likes.filter(
          id => id.toString() !== req.user
        );

    } else {

      post.likes.push(req.user);

    }

    await post.save();

    res.json({
      likes: post.likes.length
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

module.exports = {
  createPost,
  getPosts,
  deletePost,
  toggleLike
};