const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get all posts (with author)
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().populate('author', 'name email').sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

// Get single post with author
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'name email');
    if (!post) return res.status(404).json({ error: 'Not found' });
    res.json(post);
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

// Create post
router.post('/', auth, async (req, res) => {
  try {
    const { title, body } = req.body;
    if (!title || !body) return res.status(400).json({ error: 'Missing fields' });
    const post = new Post({ title, body, author: req.user.id });
    await post.save();
    res.status(201).json(post);
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

// Update post
router.put('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Not found' });
    if (post.author.toString() !== req.user.id) return res.status(403).json({ error: 'Unauthorized' });
    const { title, body } = req.body;
    post.title = title || post.title;
    post.body = body || post.body;
    post.updatedAt = Date.now();
    await post.save();
    res.json(post);
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

// Delete post
router.delete('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Not found' });
    if (post.author.toString() !== req.user.id) return res.status(403).json({ error: 'Unauthorized' });
    await post.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: 'Server error' }); }
});

module.exports = router;
