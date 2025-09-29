import express from 'express';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { protect, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id, isActive: true })
      .populate('items.product', 'name price images stock sku');

    if (!cart) {
      cart = await Cart.create({ user: req.user._id });
    }

    res.json(cart);
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get guest cart by session ID
// @route   GET /api/cart/guest/:sessionId
// @access  Public
router.get('/guest/:sessionId', async (req, res) => {
  try {
    let cart = await Cart.findOne({ 
      sessionId: req.params.sessionId, 
      isActive: true 
    }).populate('items.product', 'name price images stock sku');

    if (!cart) {
      cart = await Cart.create({ sessionId: req.params.sessionId });
    }

    res.json(cart);
  } catch (error) {
    console.error('Get guest cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Add item to cart
// @route   POST /api/cart/add
// @access  Private
router.post('/add', protect, async (req, res) => {
  try {
    const { productId, quantity = 1, variant } = req.body;

    // Validate product
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (!product.isActive) {
      return res.status(400).json({ message: 'Product is not available' });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    // Get or create cart
    let cart = await Cart.findOne({ user: req.user._id, isActive: true });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id });
    }

    // Add item to cart
    cart.addItem(product, quantity, variant);
    await cart.save();

    // Populate product details
    await cart.populate('items.product', 'name price images stock sku');

    res.json(cart);
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Add item to guest cart
// @route   POST /api/cart/guest/add
// @access  Public
router.post('/guest/add', async (req, res) => {
  try {
    const { sessionId, productId, quantity = 1, variant } = req.body;

    // Validate product
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (!product.isActive) {
      return res.status(400).json({ message: 'Product is not available' });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    // Get or create cart
    let cart = await Cart.findOne({ sessionId, isActive: true });
    if (!cart) {
      cart = await Cart.create({ sessionId });
    }

    // Add item to cart
    cart.addItem(product, quantity, variant);
    await cart.save();

    // Populate product details
    await cart.populate('items.product', 'name price images stock sku');

    res.json(cart);
  } catch (error) {
    console.error('Add to guest cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update cart item quantity
// @route   PUT /api/cart/update/:productId
// @access  Private
router.put('/update/:productId', protect, async (req, res) => {
  try {
    const { quantity, variant } = req.body;
    const { productId } = req.params;

    let cart = await Cart.findOne({ user: req.user._id, isActive: true });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.updateQuantity(productId, quantity, variant);
    await cart.save();

    await cart.populate('items.product', 'name price images stock sku');
    res.json(cart);
  } catch (error) {
    console.error('Update cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update guest cart item quantity
// @route   PUT /api/cart/guest/update/:productId
// @access  Public
router.put('/guest/update/:productId', async (req, res) => {
  try {
    const { sessionId, quantity, variant } = req.body;
    const { productId } = req.params;

    let cart = await Cart.findOne({ sessionId, isActive: true });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.updateQuantity(productId, quantity, variant);
    await cart.save();

    await cart.populate('items.product', 'name price images stock sku');
    res.json(cart);
  } catch (error) {
    console.error('Update guest cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/remove/:productId
// @access  Private
router.delete('/remove/:productId', protect, async (req, res) => {
  try {
    const { productId } = req.params;
    const { variant } = req.body;

    let cart = await Cart.findOne({ user: req.user._id, isActive: true });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.removeItem(productId, variant);
    await cart.save();

    await cart.populate('items.product', 'name price images stock sku');
    res.json(cart);
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Remove item from guest cart
// @route   DELETE /api/cart/guest/remove/:productId
// @access  Public
router.delete('/guest/remove/:productId', async (req, res) => {
  try {
    const { sessionId } = req.body;
    const { productId } = req.params;
    const { variant } = req.body;

    let cart = await Cart.findOne({ sessionId, isActive: true });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.removeItem(productId, variant);
    await cart.save();

    await cart.populate('items.product', 'name price images stock sku');
    res.json(cart);
  } catch (error) {
    console.error('Remove from guest cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Clear cart
// @route   DELETE /api/cart/clear
// @access  Private
router.delete('/clear', protect, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id, isActive: true });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.clearCart();
    await cart.save();

    res.json(cart);
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Clear guest cart
// @route   DELETE /api/cart/guest/clear
// @access  Public
router.delete('/guest/clear', async (req, res) => {
  try {
    const { sessionId } = req.body;

    let cart = await Cart.findOne({ sessionId, isActive: true });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.clearCart();
    await cart.save();

    res.json(cart);
  } catch (error) {
    console.error('Clear guest cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Apply discount code
// @route   POST /api/cart/apply-discount
// @access  Private
router.post('/apply-discount', protect, async (req, res) => {
  try {
    const { code } = req.body;

    // Here you would typically validate the discount code against your discount/coupon system
    // For now, we'll use a simple example
    let discountAmount = 0;
    let discountPercentage = 0;

    // Example discount logic
    if (code === 'SAVE10') {
      discountPercentage = 10;
    } else if (code === 'SAVE20') {
      discountPercentage = 20;
    } else if (code === 'SAVE5') {
      discountAmount = 5;
    } else {
      return res.status(400).json({ message: 'Invalid discount code' });
    }

    let cart = await Cart.findOne({ user: req.user._id, isActive: true });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.applyDiscount(code, discountAmount, discountPercentage);
    await cart.save();

    await cart.populate('items.product', 'name price images stock sku');
    res.json(cart);
  } catch (error) {
    console.error('Apply discount error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Apply discount code to guest cart
// @route   POST /api/cart/guest/apply-discount
// @access  Public
router.post('/guest/apply-discount', async (req, res) => {
  try {
    const { sessionId, code } = req.body;

    // Same discount logic as above
    let discountAmount = 0;
    let discountPercentage = 0;

    if (code === 'SAVE10') {
      discountPercentage = 10;
    } else if (code === 'SAVE20') {
      discountPercentage = 20;
    } else if (code === 'SAVE5') {
      discountAmount = 5;
    } else {
      return res.status(400).json({ message: 'Invalid discount code' });
    }

    let cart = await Cart.findOne({ sessionId, isActive: true });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.applyDiscount(code, discountAmount, discountPercentage);
    await cart.save();

    await cart.populate('items.product', 'name price images stock sku');
    res.json(cart);
  } catch (error) {
    console.error('Apply guest discount error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Remove discount code
// @route   DELETE /api/cart/remove-discount
// @access  Private
router.delete('/remove-discount', protect, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id, isActive: true });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.removeDiscount();
    await cart.save();

    await cart.populate('items.product', 'name price images stock sku');
    res.json(cart);
  } catch (error) {
    console.error('Remove discount error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Remove discount code from guest cart
// @route   DELETE /api/cart/guest/remove-discount
// @access  Public
router.delete('/guest/remove-discount', async (req, res) => {
  try {
    const { sessionId } = req.body;

    let cart = await Cart.findOne({ sessionId, isActive: true });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.removeDiscount();
    await cart.save();

    await cart.populate('items.product', 'name price images stock sku');
    res.json(cart);
  } catch (error) {
    console.error('Remove guest discount error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Merge guest cart with user cart
// @route   POST /api/cart/merge
// @access  Private
router.post('/merge', protect, async (req, res) => {
  try {
    const { sessionId } = req.body;

    const guestCart = await Cart.findOne({ sessionId, isActive: true });
    if (!guestCart) {
      return res.status(404).json({ message: 'Guest cart not found' });
    }

    let userCart = await Cart.findOne({ user: req.user._id, isActive: true });
    if (!userCart) {
      userCart = await Cart.create({ user: req.user._id });
    }

    // Merge items from guest cart to user cart
    for (const item of guestCart.items) {
      userCart.addItem(item.product, item.quantity, item.variant);
    }

    // Apply guest cart discount if any
    if (guestCart.discount.code) {
      userCart.applyDiscount(
        guestCart.discount.code,
        guestCart.discount.amount,
        guestCart.discount.percentage
      );
    }

    await userCart.save();

    // Deactivate guest cart
    guestCart.isActive = false;
    await guestCart.save();

    await userCart.populate('items.product', 'name price images stock sku');
    res.json(userCart);
  } catch (error) {
    console.error('Merge cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router; 