import express from 'express';
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from '../controllers/product.controller.js';

const router = express.Router();

// get all products
router.get('/', getProducts);
// Updates a product by id
router.put('/:id', updateProduct);
// Create new product
router.post('/', createProduct);
// Delete product by ID
router.delete('/:id', deleteProduct);

export default router;
