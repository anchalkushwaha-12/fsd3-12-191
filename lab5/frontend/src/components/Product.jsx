const Product = ({ title, thumbnail, price, rating, description }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 h-full flex flex-col">

      {/* Product Image */}
      <div className="bg-gray-100 p-4">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-48 object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="p-5 flex flex-col flex-1">

        {/* Product Title */}
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          {title}
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-sm mb-3 line-clamp-3">
          {description}
        </p>

        {/* Rating */}
        <p className="text-yellow-500 font-semibold mb-2">
          ⭐ {rating}
        </p>

        {/* Price */}
        <h3 className="text-2xl font-bold text-green-600 mb-4">
          ${price}
        </h3>

        {/* Button */}
        <button
          type="button"
          className="mt-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300 cursor-pointer"
          onClick={() => alert(`${title} selected!`)}
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
};

export default Product;