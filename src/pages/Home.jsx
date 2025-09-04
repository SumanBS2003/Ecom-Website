import "swiper/css";

import { Box, Button, Typography } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";

import { Link } from "react-router-dom";
import React from "react";
import { motion } from "framer-motion";

const banners = [
  "https://picsum.photos/id/1011/1200/400",
  "https://picsum.photos/id/1012/1200/400",
  "https://picsum.photos/id/1013/1200/400",
];

/**
 * Home.jsx
 * - Animated hero section + CTA
 */
const Home = () => {
  return (
    <Box
      sx={{
        textAlign: "center",
        p: 4,
        background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
        minHeight: "100vh",
      }}
    >
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Typography variant="h3" gutterBottom fontWeight="bold">
          Welcome to Campus Hires Ecom Website
        </Typography>
        <Typography variant="h6" gutterBottom>
          Find the best products, just like Amazon 🚀
        </Typography>
      </motion.div>

      {/* Hero Carousel */}
      <Swiper autoplay={{ delay: 3000 }} loop={true} style={{ marginTop: "20px" }}>
        {banners.map((banner, idx) => (
          <SwiperSlide key={idx}>
            <motion.img
              src={banner}
              alt="banner"
              style={{ width: "100%", borderRadius: "10px" }}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2 }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* CTA Button */}
      <Box mt={4}>
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="/products"
          sx={{
            backgroundColor: "#ff9900",
            color: "black",
            fontWeight: "bold",
            "&:hover": { backgroundColor: "#e68a00" },
          }}
        >
          Shop Now
        </Button>
      </Box>
    </Box>
  );
};

export default Home;
