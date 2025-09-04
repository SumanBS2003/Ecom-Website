import React, { useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import { AnimatePresence } from "framer-motion";
import CartDrawer from "./components/CartDrawer";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import ProductCatalog from "./pages/ProductCatalog";

/**
 * App.jsx
 * - Root app with routing + Cart Drawer state
 */
const App = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
    setCartOpen(true);
  };

  return (
    <Router>
      <Navbar onCartClick={() => setCartOpen(true)} />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/products"
            element={<ProductCatalog onAddToCart={handleAddToCart} />}
          />
        </Routes>
      </AnimatePresence>

      {/* Slide-in Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
      />
    </Router>
  );
};

export default App;
