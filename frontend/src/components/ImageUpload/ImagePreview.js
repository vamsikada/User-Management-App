// src/components/ImageUpload/ImagePreview.js
import React from 'react';

function ImagePreview({ image }) {
  return (
    image ? (  // Only display the preview if the image is available
      <div className="image-preview-container">
        <img
          src={image}  // The image source is passed as a prop
          alt="Uploaded preview"
          style={{ maxWidth: '300px', marginTop: '20px' }}  // Styling for image
        />
      </div>
    ) : null  // Do nothing if no image is selected
  );
}

export default ImagePreview;
