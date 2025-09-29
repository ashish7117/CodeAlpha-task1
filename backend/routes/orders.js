import express from 'express';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { protect, admin } from '../middleware/auth.js';
import { sendEmail } from '../utils/email.js';

const router = express.Router();

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const {
      items,
      shippingAddress,
      billingAddress,
      paymentMethod,
      shippingMethod,
      discountCode,
      notes
    } = req.body;

    // Validate cart items
    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items in order' });
    }

    // Check stock availability and calculate totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(400).json({ message: `Product ${item.name} not found` });
      }

      if (!product.isActive) {
        return res.status(400).json({ message: `Product ${item.name} is not available` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${item.name}` });
      }

      // Update product stock
      product.stock -= item.quantity;
      product.soldCount += item.quantity;
      await product.save();

      orderItems.push({
        product: product._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        variant: item.variant,
        image: item.image,
        sku: item.sku
      });

      subtotal += item.price * item.quantity;
    }

    // Calculate shipping cost
    let shippingCost = 0;
    switch (shippingMethod) {
      case 'standard':
        shippingCost = 5.99;
        break;
      case 'express':
        shippingCost = 12.99;
        break;
      case 'overnight':
        shippingCost = 24.99;
        break;
      default:
        shippingCost = 0;
    }

    // Calculate discount
    let discountAmount = 0;
    let discountPercentage = 0;
    if (discountCode) {
      // Here you would validate the discount code
      if (discountCode === 'SAVE10') {
        discountPercentage = 10;
      } else if (discountCode === 'SAVE20') {
        discountPercentage = 20;
      }
      discountAmount = (subtotal * discountPercentage) / 100;
    }

    // Calculate tax (simplified - you might want to use a tax service)
    const tax = subtotal * 0.08; // 8% tax rate

    // Calculate total
    const total = subtotal - discountAmount + shippingCost + tax;

    // Create order
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      payment: {
        method: paymentMethod,
        amount: total,
        currency: 'USD'
      },
      shipping: {
        method: shippingMethod,
        cost: shippingCost
      },
      discount: {
        code: discountCode,
        amount: discountAmount,
        percentage: discountPercentage
      },
      subtotal,
      tax,
      total,
      notes: {
        customer: notes
      }
    });

    // Clear user's cart
    const cart = await Cart.findOne({ user: req.user._id, isActive: true });
    if (cart) {
      cart.clearCart();
      await cart.save();
    }

    // Send order confirmation email
    try {
      await sendEmail({
        email: req.user.email,
        subject: 'Order Confirmation',
        template: 'orderConfirmation',
        data: {
          name: req.user.firstName,
          orderNumber: order.orderNumber,
          orderDate: order.createdAt.toLocaleDateString(),
          total: order.total.toFixed(2),
          items: orderItems,
          shippingAddress
        }
      });
    } catch (error) {
      console.error('Failed to send order confirmation email:', error);
    }

    res.status(201).json(order);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get user orders
// @route   GET /api/orders
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const orders = await Order.find({ user: req.user._id })
      .populate('items.product', 'name images')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Order.countDocuments({ user: req.user._id });
    const totalPages = Math.ceil(total / limit);

    res.json({
      orders,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'firstName lastName email')
      .populate('items.product', 'name images sku');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if user owns the order or is admin
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(order);
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update order status (admin only)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
router.put('/:id/status', protect, admin, async (req, res) => {
  try {
    const { status, trackingNumber, carrier, estimatedDelivery, note } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;

    if (trackingNumber) {
      order.shipping.trackingNumber = trackingNumber;
    }

    if (carrier) {
      order.shipping.carrier = carrier;
    }

    if (estimatedDelivery) {
      order.shipping.estimatedDelivery = new Date(estimatedDelivery);
    }

    if (note) {
      order.notes.admin = note;
    }

    await order.save();

    // Send shipping notification if status is shipped
    if (status === 'shipped' && order.shipping.trackingNumber) {
      try {
        await sendEmail({
          email: order.user.email,
          subject: 'Your Order Has Been Shipped',
          template: 'orderShipped',
          data: {
            name: order.user.firstName,
            orderNumber: order.orderNumber,
            trackingNumber: order.shipping.trackingNumber,
            carrier: order.shipping.carrier,
            estimatedDelivery: order.shipping.estimatedDelivery
          }
        });
      } catch (error) {
        console.error('Failed to send shipping notification:', error);
      }
    }

    res.json(order);
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Cancel order
// @route   PUT /api/orders/:id/cancel
// @access  Private
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if user owns the order
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Check if order can be cancelled (within 24 hours)
    const orderDate = new Date(order.createdAt);
    const now = new Date();
    const hoursDiff = (now - orderDate) / (1000 * 60 * 60);

    if (hoursDiff > 24) {
      return res.status(400).json({ message: 'Order cannot be cancelled after 24 hours' });
    }

    if (order.status !== 'pending' && order.status !== 'confirmed') {
      return res.status(400).json({ message: 'Order cannot be cancelled in current status' });
    }

    // Restore product stock
    for (const item of order.items) {
      const product = await Product.findById(item.product);
      if (product) {
        product.stock += item.quantity;
        product.soldCount -= item.quantity;
        await product.save();
      }
    }

    order.status = 'cancelled';
    await order.save();

    res.json(order);
  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get all orders (admin only)
// @route   GET /api/orders/admin/all
// @access  Private/Admin
router.get('/admin/all', protect, admin, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.paymentStatus) {
      filter['payment.status'] = req.query.paymentStatus;
    }

    const orders = await Order.find(filter)
      .populate('user', 'firstName lastName email')
      .populate('items.product', 'name images')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Order.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);

    res.json({
      orders,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get order statistics (admin only)
// @route   GET /api/orders/admin/stats
// @access  Private/Admin
router.get('/admin/stats', protect, admin, async (req, res) => {
  try {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const stats = await Order.aggregate([
      {
        $facet: {
          totalOrders: [{ $count: 'count' }],
          totalRevenue: [
            { $match: { 'payment.status': 'completed' } },
            { $group: { _id: null, total: { $sum: '$total' } } }
          ],
          todayOrders: [
            { $match: { createdAt: { $gte: startOfDay } } },
            { $count: 'count' }
          ],
          todayRevenue: [
            { 
              $match: { 
                createdAt: { $gte: startOfDay },
                'payment.status': 'completed'
              } 
            },
            { $group: { _id: null, total: { $sum: '$total' } } }
          ],
          monthOrders: [
            { $match: { createdAt: { $gte: startOfMonth } } },
            { $count: 'count' }
          ],
          monthRevenue: [
            { 
              $match: { 
                createdAt: { $gte: startOfMonth },
                'payment.status': 'completed'
              } 
            },
            { $group: { _id: null, total: { $sum: '$total' } } }
          ],
          statusCounts: [
            { $group: { _id: '$status', count: { $sum: 1 } } }
          ]
        }
      }
    ]);

    const result = {
      totalOrders: stats[0].totalOrders[0]?.count || 0,
      totalRevenue: stats[0].totalRevenue[0]?.total || 0,
      todayOrders: stats[0].todayOrders[0]?.count || 0,
      todayRevenue: stats[0].todayRevenue[0]?.total || 0,
      monthOrders: stats[0].monthOrders[0]?.count || 0,
      monthRevenue: stats[0].monthRevenue[0]?.total || 0,
      statusCounts: stats[0].statusCounts
    };

    res.json(result);
  } catch (error) {
    console.error('Get order stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router; 