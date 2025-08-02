// src/components/ImageUpload/ImageInput.js
import React from 'react';

function ImageInput({ onChange }) {
  return (
    <div className="image-input-container">
      <input
        type="file"
        accept="image/*"  // This makes sure only images are allowed
        onChange={onChange}  // The onChange handler passed as a prop
        style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f4f4f4' }}
      />
    </div>
  );
}

export default ImageInput;
