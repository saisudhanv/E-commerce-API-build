import express from 'express';
import Product from '../models/Product.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { getAdvancedProducts } from '../controllers/productController.js';

const router = express.Router();

router.get('/', async (req, res) => res.json(await Product.find()));
router.get('/', getAdvancedProducts);
router.post('/', protect, adminOnly, async (req, res) => res.status(201).json(await Product.create(req.body)));
router.put('/:id', protect, adminOnly, async (req, res) => res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })));
router.delete('/:id', protect, adminOnly, async (req, res) => { await Product.findByIdAndDelete(req.params.id); res.json({ message: 'Product deleted' }); });
export default router;