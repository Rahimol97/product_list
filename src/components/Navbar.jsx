import { useState } from "react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="bg-[rgb(217,162,153)] text-white p-4 shadow-md sticky top-0 z-50 ">
<div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold">Product Listing</h1>
          
     {/* desktop */}
           <ul className="hidden md:flex gap-6 text-sm font-medium">
          <li className="hover:text-[rgb(240,228,211)] cursor-pointer">Home</li>
          <li className="hover:text-[rgb(240,228,211)] cursor-pointer">Products</li>
          <li className="hover:text-[rgb(240,228,211)] cursor-pointer">Cart</li>
        </ul>
             {/*  Mobile Menu Button */}
              <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden bg-[rgb(220,197,178)] px-3 py-2 rounded-lg"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
    </div>
    <div
        className={`fixed top-0 right-0 h-full w-2/3 bg-[rgb(240,228,211)] text-[rgb(217,162,153)] shadow-lg transform transition-transform duration-300 ease-in-out z-40 
            ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col gap-6 text-lg font-medium">
          <button
            onClick={() => setMenuOpen(false)}
            className="self-end text-[rgb(217,162,153)] text-2xl"
          >
            ✕
          </button>
          <a href="#" className="hover:text-black">
            Home
          </a>
          <a href="#" className="hover:text-black">
            Products
          </a>
          <a href="#" className="hover:text-black">
            Cart
          </a>
        </div>
      </div>
       {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </nav>
  )
}

export default Navbar