import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5']
  },
  title: {
    type: String,
    required: [true, 'Review title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  comment: {
    type: String,
    required: [true, 'Review comment is required'],
    trim: true,
    maxlength: [1000, 'Comment cannot exceed 1000 characters']
  },
  images: [{
    url: String,
    alt: String
  }],
  isVerified: {
    type: Boolean,
    default: false
  },
  isApproved: {
    type: Boolean,
    default: true
  },
  isHelpful: {
    count: {
      type: Number,
      default: 0
    },
    users: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }]
  },
  isReported: {
    count: {
      type: Number,
      default: 0
    },
    users: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }],
    reasons: [{
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      reason: {
        type: String,
        enum: ['spam', 'inappropriate', 'fake', 'offensive', 'other']
      },
      comment: String,
      date: {
        type: Date,
        default: Date.now
      }
    }]
  },
  adminResponse: {
    comment: String,
    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    date: Date
  },
  isEdited: {
    type: Boolean,
    default: false
  },
  editHistory: [{
    title: String,
    comment: String,
    date: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Indexes
reviewSchema.index({ product: 1, createdAt: -1 });
reviewSchema.index({ user: 1 });
reviewSchema.index({ rating: 1 });
reviewSchema.index({ isApproved: 1 });
reviewSchema.index({ isVerified: 1 });

// Compound index to ensure one review per user per product
reviewSchema.index({ user: 1, product: 1 }, { unique: true });

// Virtual for helpful percentage
reviewSchema.virtual('helpfulPercentage').get(function() {
  if (this.isHelpful.count === 0) return 0;
  return Math.round((this.isHelpful.count / (this.isHelpful.count + this.isReported.count)) * 100);
});

// Method to mark review as helpful
reviewSchema.methods.markHelpful = function(userId) {
  const userIndex = this.isHelpful.users.indexOf(userId);
  
  if (userIndex === -1) {
    this.isHelpful.users.push(userId);
    this.isHelpful.count += 1;
  } else {
    this.isHelpful.users.splice(userIndex, 1);
    this.isHelpful.count -= 1;
  }
  
  return this.save();
};

// Method to report review
reviewSchema.methods.reportReview = function(userId, reason, comment = '') {
  const userIndex = this.isReported.users.indexOf(userId);
  
  if (userIndex === -1) {
    this.isReported.users.push(userId);
    this.isReported.count += 1;
    this.isReported.reasons.push({
      user: userId,
      reason: reason,
      comment: comment
    });
  }
  
  return this.save();
};

// Method to edit review
reviewSchema.methods.editReview = function(title, comment) {
  // Store current values in edit history
  this.editHistory.push({
    title: this.title,
    comment: this.comment,
    date: new Date()
  });
  
  this.title = title;
  this.comment = comment;
  this.isEdited = true;
  
  return this.save();
};

// Static method to get average rating for a product
reviewSchema.statics.getAverageRating = async function(productId) {
  const result = await this.aggregate([
    {
      $match: {
        product: new mongoose.Types.ObjectId(productId),
        isApproved: true
      }
    },
    {
      $group: {
        _id: null,
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 }
      }
    }
  ]);
  
  return result.length > 0 ? {
    average: Math.round(result[0].averageRating * 10) / 10,
    count: result[0].totalReviews
  } : { average: 0, count: 0 };
};

// Pre-save middleware to update product rating
reviewSchema.pre('save', async function(next) {
  if (this.isModified('rating') || this.isModified('isApproved')) {
    try {
      const Product = mongoose.model('Product');
      const ratingData = await this.constructor.getAverageRating(this.product);
      
      await Product.findByIdAndUpdate(this.product, {
        'rating.average': ratingData.average,
        'rating.count': ratingData.count
      });
    } catch (error) {
      console.error('Error updating product rating:', error);
    }
  }
  next();
});

// Pre-remove middleware to update product rating
reviewSchema.pre('remove', async function(next) {
  try {
    const Product = mongoose.model('Product');
    const ratingData = await this.constructor.getAverageRating(this.product);
    
    await Product.findByIdAndUpdate(this.product, {
      'rating.average': ratingData.average,
      'rating.count': ratingData.count
    });
  } catch (error) {
    console.error('Error updating product rating:', error);
  }
  next();
});

export default mongoose.model('Review', reviewSchema); 