import { useState } from "react";
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar';
import ProductList from "./components/ProductList";
import { products as mockProducts } from "./data/products";
import FilterSortBar from "./components/FilterSortBar";


function App() {
  const [searchProduct, setSearchProduct] = useState("");
 
   const [selectedCategory, setCategory] = useState("");
  const [sortBy, setSortBy] = useState("");
 
 
  let filteredProducts = mockProducts.filter((p) =>
    p.name.toLowerCase().includes(searchProduct.toLowerCase())
  );
   if (selectedCategory) {
    console.log(selectedCategory);
    filteredProducts = filteredProducts.filter(
      (p) => p.category === selectedCategory
    );
  }
  
  // Sorting
  if (sortBy === "priceLowHigh") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "priceHighLow") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "ratingHighLow") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }
   const categories = [...new Set(mockProducts.map((p) => p.category))];
   console.log(categories);
   
 return (
    <div className="bg-[rgb(250,247,243)] min-h-screen flex flex-col">
     <Navbar />
     <div className="container mx-auto p-4 flex-grow">
        {/* Search Bar */}
        <SearchBar onSearch={setSearchProduct} />
       {/* Filter + Sort */}
<FilterSortBar categories={categories}
         onFilterSort={(category, sort) => {
            setCategory(category);
            setSortBy(sort);
          }}
        />

        {/* Product List */}
 <ProductList products={filteredProducts} />
       </div>

      {/* Footer */}
      <footer className="bg-[rgb(220,197,178)] text-center text-white p-4">
        <p className="text-sm">© 2025 Product Listing App. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;