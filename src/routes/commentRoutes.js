const express = require("express");
const Comment = require("../models/Comment");
const auth = require("../middlewares/authMiddleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Comment
 *   description: Komentar
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Comment:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         postId:
 *           type: integer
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
 * /comments:
 *   post:
 *     summary: Tambah komentar
 *     tags: [Comment]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - postId
 *               - content
 *             properties:
 *               postId:
 *                 type: integer
 *                 example: 1
 *               content:
 *                 type: string
 *                 example: Komentar test
 *     responses:
 *       201:
 *         description: Komentar berhasil dibuat
 */
router.post("/", auth, async (req, res) => {
  const comment = await Comment.create({ ...req.body, userId: req.userId });
  res.status(201).json(comment);
});

/**
 * @swagger
 * /comments:
 *   get:
 *     summary: Ambil semua komentar
 *     tags: [Comment]
 *     responses:
 *       200:
 *         description: Semua komentar
 */
router.get("/", async (req, res) => {
  const comments = await Comment.findAll();
  res.json(comments);
});

/**
 * @swagger
 * /comments/{id}:
 *   put:
 *     summary: Update komentar
 *     tags: [Comment]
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
 *               content:
 *                 type: string
 *                 example: Komentar updated
 *     responses:
 *       200:
 *         description: Komentar berhasil diupdate
 */
router.put("/:id", auth, async (req, res) => {
  await Comment.update(req.body, { where: { id: req.params.id } });
  const updatedComment = await Comment.findByPk(req.params.id);
  res.json({ message: "Komentar berhasil diupdate", comment: updatedComment });
});

/**
 * @swagger
 * /comments/{id}:
 *   delete:
 *     summary: Hapus komentar
 *     tags: [Comment]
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
 *         description: Komentar berhasil dihapus
 */
router.delete("/:id", auth, async (req, res) => {
  await Comment.destroy({ where: { id: req.params.id } });
  res.json({ message: "Komentar berhasil dihapus" });
});

module.exports = router;

