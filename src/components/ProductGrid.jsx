import React, { useState } from 'react';
import ProductDetail from './ProductDetail';
import './ProductGrid.css';

const ProductGrid = ({ wishlist, setWishlist }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [
    { id: 'all', name: 'All Products', icon: '🌿' },
    { id: 'shampoo', name: 'Shampoo & Conditioner', icon: '🧴' },
    { id: 'oils', name: 'Hair Oils & Serums', icon: '💧' },
    { id: 'masks', name: 'Hair Masks & Treatments', icon: '🥥' },
    { id: 'styling', name: 'Styling Products', icon: '✨' },
    { id: 'colors', name: 'Hair Colors & Dyes', icon: '🎨' }
  ];

  const products = [
    { id: 1, name: 'Nourishing Shampoo', category: 'shampoo', price: '₹1,999', rating: 4.8, image: '/nourishing-shampoo.jpg' },
    { id: 2, name: 'Argan Oil Serum', category: 'oils', price: '₹2,699', rating: 4.9, image: '/argan-oil-serum.jpg' },
    { id: 3, name: 'Deep Repair Mask', category: 'masks', price: '₹2,399', rating: 4.7, image: '/deep-repair-mask.jpg' },
    { id: 4, name: 'Volumizing Gel', category: 'styling', price: '₹1,599', rating: 4.6, image: '/volumizing-gel.jpg' },
    { id: 5, name: 'Natural Brown Dye', category: 'colors', price: '₹1,299', rating: 4.5, image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&h=300&fit=crop' },
    { id: 6, name: 'Moisturizing Conditioner', category: 'shampoo', price: '₹2,199', rating: 4.8, image: '/conditioner.jpg' },
    { id: 7, name: 'Coconut Hair Oil', category: 'oils', price: '₹1,899', rating: 4.9, image: '/coconut-hair-oil.jpg' },
    { id: 8, name: 'Protein Treatment', category: 'masks', price: '₹2,899', rating: 4.7, image: '/protein-treatment.jpg' },
    { id: 9, name: 'Anti-Dandruff Shampoo', category: 'shampoo', price: '₹1,799', rating: 4.6, image: '/anti-dandruff-shampoo.jpg' },
    { id: 10, name: 'Keratin Conditioner', category: 'shampoo', price: '₹2,399', rating: 4.7, image: '/keratin-conditione.jpg' },
    { id: 11, name: 'Jojoba Hair Oil', category: 'oils', price: '₹2,199', rating: 4.8, image: '/jojoba-hair-oil.jpg' },
    { id: 12, name: 'Rosemary Oil Serum', category: 'oils', price: '₹1,999', rating: 4.9, image: '/rosemary-oil-serum.jpg' },
    { id: 13, name: 'Avocado Hair Mask', category: 'masks', price: '₹2,599', rating: 4.6, image: '/avocado-hair-mask.jpg' },
    { id: 14, name: 'Honey Repair Mask', category: 'masks', price: '₹2,199', rating: 4.8, image: '/honey-repair-mask.jpg' },
    { id: 15, name: 'Curl Defining Cream', category: 'styling', price: '₹1,799', rating: 4.5, image: '/curl-defining-cream.jpg' },
    { id: 16, name: 'Heat Protectant Spray', category: 'styling', price: '₹1,399', rating: 4.7, image: '/heat-protectant-spray.jpg' },
    { id: 17, name: 'Natural Black Dye', category: 'colors', price: '₹1,199', rating: 4.4, image: '/natural-black-dye.jpg' },
    { id: 18, name: 'Henna Hair Color', category: 'colors', price: '₹899', rating: 4.6, image: '/henna-hair-color.jpg' }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <section className="product-grid-section">
      <div className="container">
        <div className="section-header">
          <h2>Our Premium Haircare Collection</h2>
          <p>Discover products crafted with natural ingredients for every hair type</p>
        </div>

        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              <span className="category-icon">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card fade-in-up" onClick={() => setSelectedProduct(product)}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <button 
                  className={`wishlist-btn ${wishlist?.includes(product.id) ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setWishlist(prev => 
                      prev.includes(product.id) 
                        ? prev.filter(id => id !== product.id)
                        : [...prev, product.id]
                    );
                  }}
                >
                  {wishlist?.includes(product.id) ? '♥' : '♡'}
                </button>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="product-rating">
                  <span className="stars">★★★★★</span>
                  <span className="rating-value">({product.rating})</span>
                </div>
                <div className="product-price">{product.price}</div>
                <button className="btn btn-primary add-to-cart" onClick={e => e.stopPropagation()}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
        
        {selectedProduct && (
          <ProductDetail 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        )}
      </div>
    </section>
  );
};

export default ProductGrid;