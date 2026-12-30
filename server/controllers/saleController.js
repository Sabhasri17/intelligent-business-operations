
import Sale from '../models/saleModel.js';
import Product from '../models/productModel.js';

// Get all sales
export const getSales = async (req, res) => {
  try {
    const sales = await Sale.find()
      .populate('product', 'name sku')
      .sort({ createdAt: -1 });

    res.status(200).json(sales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new sale and reduce product stock
export const createSale = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || !quantity || Number(quantity) < 1) {
      return res.status(400).json({
        message: 'Please provide a valid product and quantity.'
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found.'
      });
    }

    const saleQuantity = Number(quantity);

    if (product.quantity < saleQuantity) {
      return res.status(400).json({
        message: 'Insufficient stock available.'
      });
    }

    const totalAmount = product.price * saleQuantity;

    product.quantity -= saleQuantity;
    await product.save();

    const sale = await Sale.create({
      product: product._id,
      productName: product.name,
      sku: product.sku,
      quantity: saleQuantity,
      unitPrice: product.price,
      totalAmount,
      soldBy: req.user._id
    });

    res.status(201).json({
      message: 'Sale completed successfully!',
      sale
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
