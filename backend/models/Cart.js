import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  sessionId: {
    type: String,
    unique: true,
    sparse: true
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    },
    variant: {
      name: String,
      value: String,
      price: Number
    },
    image: String,
    sku: String,
    stock: {
      type: Number,
      default: 0
    }
  }],
  subtotal: {
    type: Number,
    default: 0
  },
  tax: {
    type: Number,
    default: 0
  },
  shipping: {
    method: String,
    cost: {
      type: Number,
      default: 0
    }
  },
  discount: {
    code: String,
    amount: {
      type: Number,
      default: 0
    },
    percentage: {
      type: Number,
      default: 0
    }
  },
  total: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  expiresAt: {
    type: Date,
    default: function() {
      return new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
    }
  }
}, {
  timestamps: true
});

// Indexes
cartSchema.index({ user: 1 });
cartSchema.index({ sessionId: 1 });
cartSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Virtual for item count
cartSchema.virtual('itemCount').get(function() {
  return this.items.reduce((total, item) => total + item.quantity, 0);
});

// Virtual for unique product count
cartSchema.virtual('uniqueItemCount').get(function() {
  return this.items.length;
});

// Method to add item to cart
cartSchema.methods.addItem = function(product, quantity = 1, variant = null) {
  const existingItemIndex = this.items.findIndex(item => {
    if (variant) {
      return item.product.toString() === product._id.toString() && 
             item.variant.name === variant.name && 
             item.variant.value === variant.value;
    }
    return item.product.toString() === product._id.toString();
  });

  if (existingItemIndex > -1) {
    this.items[existingItemIndex].quantity += quantity;
  } else {
    const cartItem = {
      product: product._id,
      name: product.name,
      price: variant ? (variant.price || product.price) : product.price,
      quantity: quantity,
      image: product.images.find(img => img.isPrimary)?.url || product.images[0]?.url,
      sku: product.sku,
      stock: product.stock
    };

    if (variant) {
      cartItem.variant = {
        name: variant.name,
        value: variant.value,
        price: variant.price
      };
    }

    this.items.push(cartItem);
  }

  this.calculateTotals();
  return this;
};

// Method to remove item from cart
cartSchema.methods.removeItem = function(productId, variant = null) {
  this.items = this.items.filter(item => {
    if (variant) {
      return !(item.product.toString() === productId && 
               item.variant.name === variant.name && 
               item.variant.value === variant.value);
    }
    return item.product.toString() !== productId;
  });

  this.calculateTotals();
  return this;
};

// Method to update item quantity
cartSchema.methods.updateQuantity = function(productId, quantity, variant = null) {
  const item = this.items.find(item => {
    if (variant) {
      return item.product.toString() === productId && 
             item.variant.name === variant.name && 
             item.variant.value === variant.value;
    }
    return item.product.toString() === productId;
  });

  if (item) {
    if (quantity <= 0) {
      this.removeItem(productId, variant);
    } else {
      item.quantity = quantity;
      this.calculateTotals();
    }
  }

  return this;
};

// Method to calculate totals
cartSchema.methods.calculateTotals = function() {
  this.subtotal = this.items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  const discountAmount = this.discount.amount || (this.subtotal * this.discount.percentage / 100);
  const shippingCost = this.shipping.cost || 0;
  const taxAmount = this.tax || 0;

  this.total = this.subtotal - discountAmount + shippingCost + taxAmount;

  return {
    subtotal: this.subtotal,
    discount: discountAmount,
    shipping: shippingCost,
    tax: taxAmount,
    total: this.total
  };
};

// Method to clear cart
cartSchema.methods.clearCart = function() {
  this.items = [];
  this.subtotal = 0;
  this.tax = 0;
  this.shipping = { method: '', cost: 0 };
  this.discount = { code: '', amount: 0, percentage: 0 };
  this.total = 0;
  return this;
};

// Method to apply discount
cartSchema.methods.applyDiscount = function(code, amount, percentage) {
  this.discount = {
    code: code,
    amount: amount || 0,
    percentage: percentage || 0
  };
  this.calculateTotals();
  return this;
};

// Method to remove discount
cartSchema.methods.removeDiscount = function() {
  this.discount = { code: '', amount: 0, percentage: 0 };
  this.calculateTotals();
  return this;
};

// Pre-save middleware to calculate totals
cartSchema.pre('save', function(next) {
  this.calculateTotals();
  next();
});

export default mongoose.model('Cart', cartSchema); 