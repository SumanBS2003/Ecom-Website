import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Rating,
  Typography,
} from "@mui/material";
import React, { useState } from "react";

import { motion } from "framer-motion";

/**
 * ProductCard.jsx
 * - Works in both grid and list view
 */
const ProductCard = ({ product, onAddToCart, view }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
    >
      <Card
        sx={{
          height: view === "grid" ? 380 : 200,
          display: "flex",
          flexDirection: view === "list" ? "row" : "column",
          alignItems: view === "list" ? "center" : "flex-start",
          borderRadius: 3,
          boxShadow: 3,
          "&:hover": { boxShadow: 10 },
        }}
      >
        {/* Image */}
        <Box
          sx={{
            height: view === "grid" ? 180 : "100%",
            width: view === "list" ? 200 : "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <CardMedia
            component="img"
            image={hovered ? "https://picsum.photos/200/200" : product.image}
            alt={product.title}
            sx={{
              maxHeight: "100%",
              maxWidth: "100%",
              objectFit: "contain",
              transition: "0.3s ease",
            }}
          />
        </Box>

        {/* Info */}
        <CardContent sx={{ flexGrow: 1, textAlign: view === "list" ? "left" : "center" }}>
          <Typography
            variant="subtitle2"
            fontWeight="bold"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis",
              mb: 1,
            }}
          >
            {product.title}
          </Typography>
          <Typography variant="h6" color="primary" fontWeight="bold">
            ${product.price}
          </Typography>
          <Rating value={4} readOnly size="small" sx={{ mt: 1 }} />

          {/* Add to Cart */}
          <Box mt={2}>
            <Button
              variant="contained"
              onClick={() => onAddToCart(product)}
              sx={{
                backgroundColor: "#ff9900",
                color: "black",
                fontWeight: "bold",
                borderRadius: "20px",
                px: 3,
                "&:hover": { backgroundColor: "#e68a00" },
              }}
            >
              Add to Cart
            </Button>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
