import { useState } from "react";

function SearchBar({onSearch}) {
  const [searchProduct, setSearchProduct] = useState("");
 const handleChange = (event) => {
    const value = event.target.value;
    setSearchProduct(value); // Update internal state
    onSearch(value);      // Notify parent
  };

  return (
    <div className="my-4">
    <input
      type="text"
      placeholder="Search products..."
      value={searchProduct}
      onChange={handleChange}
      className="border border-[rgb(217,162,153)] rounded-lg p-2 w-full md:w-1/2 bg-[rgb(250,247,243)] focus:outline-none focus:ring-2 focus:ring-[rgb(217,162,153)]"
    />
    </div>
  );
}

export default SearchBar;
