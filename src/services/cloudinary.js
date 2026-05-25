/**
 * Service to manage image optimization.
 * Can handle both Unsplash dynamic query optimization and Cloudinary-ready URLs.
 */
export const optimizeImage = (url, { width = 1200, quality = 80, blur = false } = {}) => {
  if (!url) return '';

  // Check if it's an Unsplash URL, apply Unsplash source API transformations
  if (url.includes('unsplash.com')) {
    const baseUrl = url.split('?')[0];
    let params = `?auto=format&fit=crop&q=${quality}&w=${width}`;
    if (blur) {
      params += '&blur=150'; // Apply extreme blur for placeholder preview
    }
    return `${baseUrl}${params}`;
  }

  // Check if it's a Cloudinary URL (standard format: res.cloudinary.com/cloud_name/image/upload/v12345/path/image.jpg)
  if (url.includes('cloudinary.com')) {
    const parts = url.split('/upload/');
    if (parts.length === 2) {
      let transformation = `f_auto,q_auto,w_${width},c_fill`;
      if (blur) {
        transformation += ',e_blur:1000';
      }
      return `${parts[0]}/upload/${transformation}/${parts[1]}`;
    }
  }

  // Return standard URL if unrecognized
  return url;
};

/**
 * Returns a tiny blurred placeholder URL for lazy-loaded images (blur-up technique)
 */
export const getBlurPlaceholder = (url) => {
  return optimizeImage(url, { width: 30, quality: 20, blur: true });
};
