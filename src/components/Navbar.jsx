import {
  AppBar,
  Box,
  Button,
  IconButton,
  Toolbar,
  Typography,
  useScrollTrigger,
} from "@mui/material";

import { Link } from "react-router-dom";
import React from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

/**
 * Navbar.jsx
 * - Amazon-style sticky navbar
 * - Home + Products left
 * - Cart on right
 * - Shadow appears when scrolling
 */
const Navbar = ({ onCartClick }) => {
  // Detects if user has scrolled down
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 0 });

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: "#131921",
        boxShadow: trigger ? 4 : "none", // shadow only when scrolling
        transition: "0.3s ease",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Left: Logo + Navigation */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: "bold", cursor: "pointer" }}
            component={Link}
            to="/"
            color="inherit"
          >
            MyShop
          </Typography>

          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/products">
            Products
          </Button>
        </Box>

        {/* Right: Cart Icon */}
        <IconButton color="inherit" onClick={onCartClick}>
          <ShoppingCartIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
