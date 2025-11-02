import mongoose from 'mongoose';
import Product from '../models/Product.js';

// Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.log('Error in fecthing products', error.message);
    req.status(500).json({ success: false, message: 'Server Error' });
  }
};

//updaes
export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const update = req.body;

  //validate id
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ success: false, message: 'Invalid product ID' });
  }

  //Updates if no server error
  try {
    const product = await Product.findByIdAndUpdate(id, update, { new: true });
    res.status(200).json({
      success: true,
      data: product,
      message: 'Product sucessfully updated',
    });

    //Respond if error is caught
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

//creates new product
export const createProduct = async (req, res) => {
  const product = req.body; // user data

  //verify if fields are filled
  if (!product.name || !product.price || !product.desc || !product.image) {
    return res
      .status(400)
      .json({ success: false, message: 'All fields are required' });
  }

  //Creates new product
  const newProduct = new Product(product);
  try {
    await newProduct.save();
    return res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.error('Error saving product:', error);
    return res.status(500).json({ success: false, message: 'Server Error' });
  }
};

//deletes
export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404).json({ success: false, message: 'Invalid id!' });
  }

  //Try catch
  try {
    await Product.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
