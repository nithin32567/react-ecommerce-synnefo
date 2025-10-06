import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/productSlice";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductCard = ({ product }) => {
  const { cart } = useSelector((state) => state.products);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const dispatch = useDispatch();

  console.log(cart, "======================");

  if (!product) return null;

  const {
    id,
    title,
    description,
    price,
    discountPercentage,
    rating,
    stock,
    images,
    thumbnail,
    category,
    availabilityStatus,
    tags,
  } = product;

  const discountedPrice = price - (price * discountPercentage) / 100;
  const isInStock = stock > 0;

  const handleImageChange = (index) => {
    setCurrentImageIndex(index);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className="text-yellow-400">
          ★
        </span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="text-yellow-400">
          ☆
        </span>
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="text-gray-300">
          ☆
        </span>
      );
    }

    return stars;
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.title} added to cart!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group">
      {/* Image Section */}
      <div className="relative">
        <Link to={`/product/${id}`}>
          <div className="aspect-square overflow-hidden bg-gray-50">
            <img
              src={images?.[currentImageIndex] || thumbnail}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>

        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
            -{discountPercentage}%
          </div>
        )}

        {/* Stock Status */}
        <div
          className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${
            isInStock
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {isInStock ? "In Stock" : "Out of Stock"}
        </div>

        {/* Image Thumbnails */}
        {images && images.length > 1 && (
          <div className="absolute bottom-3 left-3 flex gap-1">
            {images.slice(0, 3).map((image, index) => (
              <button
                key={index}
                onClick={() => handleImageChange(index)}
                className={`w-8 h-8 rounded border-2 overflow-hidden ${
                  currentImageIndex === index
                    ? "border-blue-500"
                    : "border-white"
                }`}
              >
                <img
                  src={image}
                  alt={`${title} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4">
        {/* Category & Tags */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
            {category}
          </span>
          {tags && tags.length > 0 && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              {tags[0]}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-semibold text-gray-900 text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{description}</p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex">{renderStars(rating)}</div>
          <span className="text-sm text-gray-600">({rating})</span>
        </div>

        {/* Price Section */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              ${discountedPrice.toFixed(2)}
            </span>
            {discountPercentage > 0 && (
              <span className="text-lg text-gray-500 line-through">
                ${price.toFixed(2)}
              </span>
            )}
          </div>
          <div className="text-sm text-gray-500">Stock: {stock}</div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => handleAddToCart(product)}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
              !isInStock
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : cart.items.some((item) => item.id === id)
                ? "bg-green-600 hover:bg-green-700 text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
            disabled={!isInStock || cart.items.some((item) => item.id === id)}
          >
            {!isInStock
              ? "Out of Stock"
            : cart.items.some((item) => item.id === id)
              ? "Already in Cart"
              : "Add to Cart"}
          </button>
          <button
            onClick={() => handleAddToCart(product)}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
