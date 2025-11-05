const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const Post = require('../models/Post');
const auth = require('../middleware/auth');

// Get comments for post
router.get('/post/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId }).populate('author', 'name').sort({ createdAt: 1 });
    res.json(comments);
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

// Create comment
router.post('/', auth, async (req, res) => {
  try {
    const { postId, content } = req.body;
    if (!postId || !content) return res.status(400).json({ error: 'Missing fields' });
    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    const comment = new Comment({ post: postId, author: req.user.id, content });
    await comment.save();
    const saved = await comment.populate('author', 'name');
    res.status(201).json(saved);
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

// Delete comment (author or post owner)
router.delete('/:id', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id).populate('post');
    if (!comment) return res.status(404).json({ error: 'Not found' });
    // allow deletion by comment author or post author
    if (comment.author.toString() !== req.user.id && comment.post.author.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    await comment.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

module.exports = router;
