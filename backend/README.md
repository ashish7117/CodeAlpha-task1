# E-Commerce Backend API

A comprehensive Node.js backend API for an E-Commerce platform built with Express.js, MongoDB, and JWT authentication.

## Features

- **User Authentication & Authorization**
  - JWT-based authentication
  - Email verification
  - Password reset functionality
  - Role-based access control (User/Admin)

- **Product Management**
  - CRUD operations for products
  - Category management
  - Product search and filtering
  - Image handling
  - Inventory management

- **Shopping Cart**
  - Add/remove items
  - Quantity management
  - Guest cart support
  - Cart persistence
  - Discount code application

- **Order Management**
  - Order creation and tracking
  - Multiple payment methods
  - Order status updates
  - Email notifications
  - Order cancellation

- **Review System**
  - Product reviews and ratings
  - Review moderation
  - Helpful voting
  - Review reporting

- **Admin Dashboard**
  - User management
  - Order management
  - Product management
  - Analytics and statistics
  - Review moderation

## Tech Stack

- **Runtime**: Node.js (v22.14.0)
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Email**: Nodemailer
- **File Upload**: Multer
- **Payment**: Stripe (integrated)
- **Security**: Helmet, CORS, Rate Limiting

## Project Structure

```
backend/
├── config/           # Configuration files
├── controllers/      # Route controllers
├── middleware/       # Custom middleware
├── models/          # Database models
├── routes/          # API routes
├── utils/           # Utility functions
├── server.js        # Main server file
├── package.json     # Dependencies
└── README.md        # This file
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd E-Commerce/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017/ecommerce

   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRE=7d

   # Frontend URL
   FRONTEND_URL=http://localhost:5173

   # Email Configuration
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password

   # Stripe Configuration
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-email` - Verify email address
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/sale` - Get products on sale
- `GET /api/products/search` - Search products

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update/:productId` - Update cart item
- `DELETE /api/cart/remove/:productId` - Remove item from cart
- `POST /api/cart/apply-discount` - Apply discount code
- `DELETE /api/cart/clear` - Clear cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/cancel` - Cancel order
- `PUT /api/orders/:id/status` - Update order status (Admin)

### Reviews
- `GET /api/reviews/product/:productId` - Get product reviews
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review
- `POST /api/reviews/:id/helpful` - Mark review as helpful
- `POST /api/reviews/:id/report` - Report review

### Users (Admin)
- `GET /api/users/admin/all` - Get all users
- `GET /api/users/admin/:id` - Get single user
- `PUT /api/users/admin/:id` - Update user
- `DELETE /api/users/admin/:id` - Delete user
- `GET /api/users/admin/stats` - Get user statistics

## Database Models

### User
- Authentication fields (email, password)
- Profile information (firstName, lastName, phone)
- Address management
- Email verification
- Role-based access

### Product
- Product details (name, description, price)
- Category and brand
- Images and variants
- Inventory management
- SEO fields

### Order
- Order items and totals
- Shipping and billing addresses
- Payment information
- Status tracking
- Order history

### Cart
- Cart items
- User or session association
- Discount application
- Total calculations

### Review
- Product reviews and ratings
- User verification
- Moderation system
- Helpful voting

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt for password security
- **Rate Limiting**: Prevent abuse with request limiting
- **CORS**: Cross-origin resource sharing configuration
- **Helmet**: Security headers
- **Input Validation**: Request validation and sanitization
- **Role-based Access**: Admin and user role management

## Email Integration

The backend includes email functionality for:
- Email verification
- Password reset
- Order confirmations
- Shipping notifications

Configure your email settings in the `.env` file to enable email features.

## Payment Integration

Stripe integration is included for payment processing:
- Payment method handling
- Webhook processing
- Payment status tracking

## Development

### Running in Development
```bash
npm run dev
```

### Running Tests
```bash
npm test
```

### Code Formatting
```bash
npm run format
```

### Linting
```bash
npm run lint
```

## Deployment

1. **Set up MongoDB**
   - Use MongoDB Atlas for cloud hosting
   - Or set up a local MongoDB instance

2. **Environment Variables**
   - Set all required environment variables
   - Use strong JWT secrets
   - Configure email and payment settings

3. **Deploy to Platform**
   - Heroku, Vercel, or any Node.js hosting platform
   - Ensure MongoDB connection is accessible

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository. 