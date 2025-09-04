import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";

import React from "react";

/**
 * CartDrawer.jsx
 * - Slide-in drawer for cart items
 */
const CartDrawer = ({ open, onClose, cartItems }) => {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 300, p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Your Cart
        </Typography>
        {cartItems.length === 0 ? (
          <Typography>No items yet</Typography>
        ) : (
          <List>
            {cartItems.map((item, i) => (
              <ListItem key={i} divider>
                <ListItemText
                  primary={item.title}
                  secondary={`$${item.price}`}
                />
              </ListItem>
            ))}
          </List>
        )}
      </Box>
    </Drawer>
  );
};

export default CartDrawer;
