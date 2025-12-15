import React from 'react';
import './ProductDetail.css';

const ProductDetail = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="product-detail-overlay" onClick={onClose}>
      <div className="product-detail-modal" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="product-detail-content">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="product-detail-info">
            <h2>{product.name}</h2>
            <div className="product-rating">
              <span className="stars">★★★★★</span>
              <span className="rating-value">({product.rating})</span>
            </div>
            <div className="product-price">{product.price}</div>
            <p className="product-description">
              Premium natural haircare product crafted with organic ingredients for healthy, beautiful hair.
            </p>
            <div className="product-actions">
              <button className="btn btn-primary">Add to Cart</button>
              <button className="btn btn-secondary">Buy Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;