import React, { useState } from "react";
import "./ProductList.css";

const PRODUCTS = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    price: 349.99,
    originalPrice: 449.99,
    rating: 4.8,
    reviews: 2341,
    image: "🎧",
    tag: "Best Seller",
    tagColor: "#6366f1",
  },
  {
    id: 2,
    name: "Ultra-Slim Mechanical Keyboard",
    price: 179.99,
    originalPrice: 219.99,
    rating: 4.7,
    reviews: 1892,
    image: "⌨️",
    tag: "New",
    tagColor: "#10b981",
  },
  {
    id: 3,
    name: "4K Ultra HD Webcam Pro",
    price: 199.99,
    originalPrice: null,
    rating: 4.5,
    reviews: 876,
    image: "📷",
    tag: null,
    tagColor: null,
  },
  {
    id: 4,
    name: "Ergonomic Vertical Mouse",
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.6,
    reviews: 1543,
    image: "🖱️",
    tag: "Sale",
    tagColor: "#ef4444",
  },
  {
    id: 5,
    name: "USB-C Docking Station Hub",
    price: 149.99,
    originalPrice: null,
    rating: 4.4,
    reviews: 632,
    image: "🔌",
    tag: null,
    tagColor: null,
  },
  {
    id: 6,
    name: "Portable Monitor 15.6″ OLED",
    price: 429.99,
    originalPrice: 529.99,
    rating: 4.9,
    reviews: 3210,
    image: "🖥️",
    tag: "Top Rated",
    tagColor: "#f59e0b",
  },
];

const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="mf-stars" aria-label={`Rating: ${rating} out of 5`}>
      {[...Array(5)].map((_, i) => (
        <span key={i} className={`mf-star ${i < full ? "mf-star--full" : i === full && half ? "mf-star--half" : ""}`}>
          ★
        </span>
      ))}
    </span>
  );
};

const ProductCard = ({ product }) => {
  const [hovered, setHovered] = useState(false);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <article
      className={`mf-product-card${hovered ? " mf-product-card--hovered" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {product.tag && (
        <span className="mf-product-card__tag" style={{ background: product.tagColor }}>
          {product.tag}
        </span>
      )}

      <div className="mf-product-card__image">
        <span className="mf-product-card__emoji">{product.image}</span>
      </div>

      <div className="mf-product-card__body">
        <h3 className="mf-product-card__name">{product.name}</h3>

        <div className="mf-product-card__rating">
          <StarRating rating={product.rating} />
          <span className="mf-product-card__rating-num">{product.rating}</span>
          <span className="mf-product-card__reviews">({product.reviews.toLocaleString()})</span>
        </div>

        <div className="mf-product-card__pricing">
          <span className="mf-product-card__price">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <>
              <span className="mf-product-card__original">${product.originalPrice.toFixed(2)}</span>
              <span className="mf-product-card__discount">-{discount}%</span>
            </>
          )}
        </div>

        <button className="mf-product-card__btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          Add to Cart
        </button>
      </div>
    </article>
  );
};

const ProductList = () => {
  return (
    <section className="mf-products">
      <div className="mf-products__header">
        <div>
          <h2 className="mf-products__title">Featured Products</h2>
          <p className="mf-products__subtitle">
            Hand-picked items curated by our team
          </p>
        </div>
        <span className="mf-products__team-badge">Team B</span>
      </div>

      <div className="mf-products__grid">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
