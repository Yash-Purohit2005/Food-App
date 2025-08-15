import React, { useContext, useState } from 'react'
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { DataContext } from "../context/UserContext";
import Cart from "../components/Cart";
import { useSelector } from "react-redux";
function Navbar() {

  const { input, setInput } = useContext(DataContext);
  const [showCart, setShowCart] = useState(true);
  let items = useSelector(state=>state.cart);

  return (
    <div>
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-10 fw-full h-[80px] bg-white shadow-lg">
        {/* Logo */}
        <span className="text-2xl font-serif">Foody</span>

        {/* Search Box */}
        <div className="flex items-center gap-2 w-[45%] border border-gray-300 px-3 py-2 rounded-lg shadow-sm">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search item here"
            className="outline-none w-full"
            onChange={(e) => setInput(e.target.value)}
            value={input}

          />
        </div>

        {/* Cart Icon */}
        <div className="relative cursor-pointer" onClick={() => setShowCart(!showCart)}>
          <FaShoppingCart size={30} color="gray" />
          <sup className="absolute -top-4 -right-4 bg-red-400 text-white text-sm font-bold px-2 py-1 rounded-full">
            {items.length}
          </sup>
        </div>

        {/* Cart Panel (Hidden/Shown Using CSS) */}
        <Cart showCart={showCart} setShowCart={setShowCart} />


      </div>

    </div>
  );
}

export default Navbar;
