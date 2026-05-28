/**
 * Service to manage image optimization.
 * Can handle both Unsplash dynamic query optimization and Cloudinary-ready URLs.
 */
export const optimizeImage = (url, { width = 1200, quality = 80, blur = false } = {}) => {
  if (!url) return '';

  // Google Drive direct links handling (resize dynamically)
  if (url.includes('drive.google.com') || url.includes('lh3.googleusercontent.com')) {
    // If it's a drive.google.com/uc link, convert it to lh3 for resizability
    let fileId = '';
    if (url.includes('id=')) {
      fileId = url.split('id=')[1].split('&')[0];
    } else if (url.includes('/d/')) {
      fileId = url.split('/d/')[1].split('=')[0];
    }
    
    if (fileId) {
      // Append resizing parameters
      let params = `=w${width}`;
      if (blur) params += '-w30-blur100'; // Google's proxy supports some blur/size flags, but simple tiny width is usually enough
      else if (blur) params = `=w30`; 
      
      return `https://lh3.googleusercontent.com/d/${fileId}${params}`;
    }
  }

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
