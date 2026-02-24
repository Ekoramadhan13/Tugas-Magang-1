const express = require("express");
const Like = require("../models/Like");
const auth = require("../middlewares/authMiddleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Like
 *   description: Like Post
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Like:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         postId:
 *           type: integer
 *         userId:
 *           type: integer
 *         createdAt:
 *           type: string
 *         updatedAt:
 *           type: string
 */

/**
 * @swagger
 * /likes:
 *   post:
 *     summary: Like post
 *     tags: [Like]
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
 *             properties:
 *               postId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Like berhasil dibuat
 */
router.post("/", auth, async (req, res) => {
  const like = await Like.create({ ...req.body, userId: req.userId });
  res.status(201).json(like);
});

/**
 * @swagger
 * /likes:
 *   get:
 *     summary: Ambil semua like
 *     tags: [Like]
 *     responses:
 *       200:
 *         description: Semua like
 */
router.get("/", async (req, res) => {
  const likes = await Like.findAll();
  res.json(likes);
});

/**
 * @swagger
 * /likes/{id}:
 *   delete:
 *     summary: Hapus like
 *     tags: [Like]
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
 *         description: Like berhasil dihapus
 */
router.delete("/:id", auth, async (req, res) => {
  await Like.destroy({ where: { id: req.params.id } });
  res.json({ message: "Like berhasil dihapus" });
});

module.exports = router;

