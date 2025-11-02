import apiService from './apiService';

/**
 * Fetches the user's current cart from the backend.
 * (GET /api/cart)
 */
export const getCart = () => {
  return apiService.get('/cart');
};

/**
 * Adds a product to the cart.
 * (POST /api/cart/add)
 * @param {number} productId The ID of the product
 * @param {number} quantity The quantity to add
 */
export const addToCart = (productId, quantity) => {
  return apiService.post('/cart/add', null, { // No body, use params
    params: {
      productId: productId,
      quantity: quantity
    }
  });
};

/**
 * Updates the quantity of a product in the cart.
 * (PUT /api/cart/update)
 * @param {number} productId The ID of the product
 * @param {number} quantity The new quantity
 */
export const updateQuantity = (productId, quantity) => {
  return apiService.put('/cart/update', null, { // No body, use params
    params: {
      productId: productId,
      quantity: quantity
    }
  });
};

/**
 * Removes a product from the cart.
 * (DELETE /api/cart/remove/{productId})
 * @param {number} productId The ID of the product to remove
 */
export const removeFromCart = (productId) => {
  return apiService.delete(`/cart/remove/${productId}`);
};

/**
 * Applies a coupon code to the cart.
 * (POST /api/cart/apply-coupon)
 * @param {string} code The coupon code
 */
export const applyCoupon = (code) => {
  return apiService.post('/cart/apply-coupon', { code: code });
};

/**
 * Removes the currently applied coupon.
 * (POST /api/cart/remove-coupon)
 */
export const removeCoupon = () => {
  return apiService.post('/cart/remove-coupon');
};