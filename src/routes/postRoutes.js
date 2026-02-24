const express = require("express");
const Post = require("../models/Post");
const auth = require("../middlewares/authMiddleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Post
 *   description: Manajemen Post
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Post:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         title:
 *           type: string
 *         content:
 *           type: string
 *         userId:
 *           type: integer
 *         createdAt:
 *           type: string
 *         updatedAt:
 *           type: string
 */

/**
 * @swagger
 * /posts:
 *   post:
 *     summary: Buat post baru
 *     tags: [Post]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *                 example: Judul Post Test
 *               content:
 *                 type: string
 *                 example: Isi post untuk testing
 *     responses:
 *       201:
 *         description: Post berhasil dibuat
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Post'
 */
router.post("/", auth, async (req, res) => {
  const post = await Post.create({
    title: req.body.title,
    content: req.body.content,
    userId: req.userId
  });
  res.status(201).json(post);
});

/**
 * @swagger
 * /posts:
 *   get:
 *     summary: Ambil semua post
 *     tags: [Post]
 *     responses:
 *       200:
 *         description: Daftar semua post
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Post'
 */
router.get("/", async (req, res) => {
  const posts = await Post.findAll();
  res.json(posts);
});

/**
 * @swagger
 * /posts/{id}:
 *   put:
 *     summary: Update post
 *     tags: [Post]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: Post berhasil diupdate
 */
router.put("/:id", auth, async (req, res) => {
  await Post.update(req.body, { where: { id: req.params.id } });
  const updatedPost = await Post.findByPk(req.params.id);
  res.status(200).json({ message: "Post berhasil diupdate", post: updatedPost });
});

/**
 * @swagger
 * /posts/{id}:
 *   delete:
 *     summary: Hapus post
 *     tags: [Post]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Post berhasil dihapus
 */
router.delete("/:id", auth, async (req, res) => {
  await Post.destroy({ where: { id: req.params.id } });
  res.status(200).json({ message: "Post berhasil dihapus" });
});

module.exports = router;
