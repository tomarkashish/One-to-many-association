const User = require('../models/user.model');
const Post = require('../models/post.model');

// Create user
exports.createUserWithPosts = async (req, res) => {
  try {
    const user = await User.create(req.body.user);

    const posts = await Promise.all(
      req.body.posts.map(post =>
        Post.create({ ...post, UserId: user.id })
      )
    );

    res.json({ user, posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get users
exports.getUsersWithPosts = async (req, res) => {
  try {
    const users = await User.findAll({
      include: Post
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
