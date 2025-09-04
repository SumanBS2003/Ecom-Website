import {
  Box,
  Button,
  Grid,
  Skeleton,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";

import ProductCard from "../components/ProductCard";
import ViewListIcon from "@mui/icons-material/ViewList";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import axios from "axios";
import { motion } from "framer-motion";

/**
 * ProductCatalog.jsx
 * - Grid/List view toggle
 * - Skeleton loaders
 * - Staggered animations
 */
const ProductCatalog = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState("grid"); // grid or list

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } },
  };

  const fetchProducts = async (pageNumber) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://fakestoreapi.com/products?limit=8&page=${pageNumber}`
      );
      setProducts((prev) => [...prev, ...res.data]);
    } catch (err) {
      console.error("❌ API Error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  return (
    <Box p={4}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Product Catalog
        </Typography>

        {/* View Toggle */}
        <ToggleButtonGroup
          value={view}
          exclusive
          onChange={(e, newView) => newView && setView(newView)}
        >
          <ToggleButton value="grid">
            <ViewModuleIcon />
          </ToggleButton>
          <ToggleButton value="list">
            <ViewListIcon />
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Product Grid/List */}
      <Grid
        container
        spacing={3}
        component={motion.div}
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {loading && products.length === 0
          ? [...Array(8)].map((_, i) => (
              <Grid item xs={12} sm={6} md={view === "grid" ? 3 : 12} key={i}>
                <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 2, mb: 1 }} />
                <Skeleton width="80%" />
                <Skeleton width="40%" />
              </Grid>
            ))
          : products.map((product) => (
              <Grid
                item
                xs={12}
                sm={view === "grid" ? 6 : 12}
                md={view === "grid" ? 3 : 12}
                key={product.id}
                component={motion.div}
                variants={cardVariants}
              >
                <ProductCard product={product} onAddToCart={onAddToCart} view={view} />
              </Grid>
            ))}
      </Grid>

      {/* Load More */}
      <Box textAlign="center" mt={4}>
        {loading ? (
          <Typography>Loading...</Typography>
        ) : (
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#ff9900",
              color: "black",
              fontWeight: "bold",
              "&:hover": { backgroundColor: "#e68a00" },
            }}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Load More
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default ProductCatalog;
