import { useState } from "react";

function FilterSortBar({ categories,onFilterSort }) {
  const [selectedCategory, setCategory] = useState("");
  const [sortBy, setSortBy] = useState("");
  const handleCategoryChange = (event) => {
    const value = event.target.value;
    setCategory(value);
    onFilterSort(value, sortBy); 
  };

  const handleSortChange = (event) => {
    const value = event.target.value;
    setSortBy(value);
    onFilterSort(selectedCategory, value); 
  };
  return (
    <div className="flex flex-col md:flex-row gap-4 my-4">
      {/* Category Filter */}
      <select
        value={selectedCategory}
        onChange={handleCategoryChange}
        className="border border-[rgb(220,197,178)] p-2 rounded-lg bg-[rgb(240,228,211)] text-gray-700 focus:outline-none focus:ring-2 focus:ring-[rgb(217,162,153)]"
      >
        <option value="">All Categories</option>
        {categories.map((cat, i) => (
          <option key={i} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Sorting */}
      <select
        value={sortBy}
        onChange={handleSortChange}
        className="border border-[rgb(220,197,178)] p-2 rounded-lg bg-[rgb(240,228,211)] text-gray-700 focus:outline-none focus:ring-2 focus:ring-[rgb(217,162,153)]"
      >
        <option value="">Sort By</option>
        <option value="priceLowHigh">Price: Low to High</option>
        <option value="priceHighLow">Price: High to Low</option>
        <option value="ratingHighLow">Rating: High to Low</option>
      </select>
    </div>
  );
}

export default FilterSortBar;
