const ProductCard = ({ product }) => {
  const handleAddToCart = () => {
    console.log(`Added to cart: ${product.name}`);
  };

  return (
    <div className="bg-[rgb(240,228,211)] rounded-2xl shadow-md p-4 hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-30 h-auto rounded-lg mb-2"
      />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-sm text-gray-600">{product.category}</p>
      <p className="font-bold text-[rgb(217,162,153)]">₹{product.price}</p>
      <p className="text-yellow-600">⭐ {product.rating}</p>
      <button
        onClick={handleAddToCart}
        className="mt-2 w-full bg-[rgb(217,162,153)] text-white py-2 rounded-xl hover:bg-[rgb(220,197,178)]"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
