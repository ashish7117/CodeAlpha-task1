import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../utils/api';

// Async thunks
export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/cart');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch cart');
    }
  }
);

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ productId, quantity = 1, variant }, { rejectWithValue }) => {
    try {
      const response = await api.post('/cart/add', {
        productId,
        quantity,
        variant
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add to cart');
    }
  }
);

export const updateCartItem = createAsyncThunk(
  'cart/updateCartItem',
  async ({ productId, quantity, variant }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/cart/update/${productId}`, {
        quantity,
        variant
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update cart item');
    }
  }
);

export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async ({ productId, variant }, { rejectWithValue }) => {
    try {
      await api.delete(`/cart/remove/${productId}`, {
        data: { variant }
      });
      return { productId, variant };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove from cart');
    }
  }
);

export const clearCart = createAsyncThunk(
  'cart/clearCart',
  async (_, { rejectWithValue }) => {
    try {
      await api.delete('/cart/clear');
      return null;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to clear cart');
    }
  }
);

export const applyDiscount = createAsyncThunk(
  'cart/applyDiscount',
  async (code, { rejectWithValue }) => {
    try {
      const response = await api.post('/cart/apply-discount', { code });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to apply discount');
    }
  }
);

export const removeDiscount = createAsyncThunk(
  'cart/removeDiscount',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.delete('/cart/remove-discount');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove discount');
    }
  }
);

const initialState = {
  items: [],
  subtotal: 0,
  tax: 0,
  shipping: {
    method: '',
    cost: 0
  },
  discount: {
    code: '',
    amount: 0,
    percentage: 0
  },
  total: 0,
  itemCount: 0,
  loading: false,
  error: null
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setShippingMethod: (state, action) => {
      state.shipping.method = action.payload.method;
      state.shipping.cost = action.payload.cost;
      // Recalculate total
      const discountAmount = state.discount.amount || (state.subtotal * state.discount.percentage / 100);
      state.total = state.subtotal - discountAmount + state.shipping.cost + state.tax;
    },
    setTax: (state, action) => {
      state.tax = action.payload;
      // Recalculate total
      const discountAmount = state.discount.amount || (state.subtotal * state.discount.percentage / 100);
      state.total = state.subtotal - discountAmount + state.shipping.cost + state.tax;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch cart
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || [];
        state.subtotal = action.payload.subtotal || 0;
        state.tax = action.payload.tax || 0;
        state.shipping = action.payload.shipping || { method: '', cost: 0 };
        state.discount = action.payload.discount || { code: '', amount: 0, percentage: 0 };
        state.total = action.payload.total || 0;
        state.itemCount = action.payload.itemCount || 0;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Add to cart
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || [];
        state.subtotal = action.payload.subtotal || 0;
        state.tax = action.payload.tax || 0;
        state.shipping = action.payload.shipping || { method: '', cost: 0 };
        state.discount = action.payload.discount || { code: '', amount: 0, percentage: 0 };
        state.total = action.payload.total || 0;
        state.itemCount = action.payload.itemCount || 0;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Update cart item
      .addCase(updateCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || [];
        state.subtotal = action.payload.subtotal || 0;
        state.tax = action.payload.tax || 0;
        state.shipping = action.payload.shipping || { method: '', cost: 0 };
        state.discount = action.payload.discount || { code: '', amount: 0, percentage: 0 };
        state.total = action.payload.total || 0;
        state.itemCount = action.payload.itemCount || 0;
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Remove from cart
      .addCase(removeFromCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.loading = false;
        const { productId, variant } = action.payload;
        state.items = state.items.filter(item => {
          if (variant) {
            return !(item.product === productId && 
                     item.variant?.name === variant.name && 
                     item.variant?.value === variant.value);
          }
          return item.product !== productId;
        });
        // Recalculate totals
        state.subtotal = state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        state.itemCount = state.items.reduce((total, item) => total + item.quantity, 0);
        const discountAmount = state.discount.amount || (state.subtotal * state.discount.percentage / 100);
        state.total = state.subtotal - discountAmount + state.shipping.cost + state.tax;
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Clear cart
      .addCase(clearCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.loading = false;
        state.items = [];
        state.subtotal = 0;
        state.tax = 0;
        state.shipping = { method: '', cost: 0 };
        state.discount = { code: '', amount: 0, percentage: 0 };
        state.total = 0;
        state.itemCount = 0;
      })
      .addCase(clearCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Apply discount
      .addCase(applyDiscount.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(applyDiscount.fulfilled, (state, action) => {
        state.loading = false;
        state.discount = action.payload.discount || { code: '', amount: 0, percentage: 0 };
        state.total = action.payload.total || 0;
      })
      .addCase(applyDiscount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Remove discount
      .addCase(removeDiscount.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeDiscount.fulfilled, (state, action) => {
        state.loading = false;
        state.discount = { code: '', amount: 0, percentage: 0 };
        state.total = action.payload.total || 0;
      })
      .addCase(removeDiscount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearError, setShippingMethod, setTax } = cartSlice.actions;
export default cartSlice.reducer; 