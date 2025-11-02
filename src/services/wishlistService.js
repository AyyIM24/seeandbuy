import apiService from './apiService';

/**
 * Fetches the user's current wishlist from the backend.
 * (GET /api/wishlist)
 */
export const getWishlist = () => {
  return apiService.get('/wishlist');
};

/**
 * Adds a product to the wishlist.
 * (POST /api/wishlist/add)
 * @param {number} productId The ID of the product
 */
export const addToWishlist = (productId) => {
  return apiService.post('/wishlist/add', null, {
    params: {
      productId: productId
    }
  });
};

/**
 * Removes a product from the wishlist.
 * (DELETE /api/wishlist/remove/{productId})
 * @param {number} productId The ID of the product to remove
 */
export const removeFromWishlist = (productId) => {
  return apiService.delete(`/wishlist/remove/${productId}`);
};
