import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  products: localStorage.getItem("products")
    ? JSON.parse(localStorage.getItem("products"))
    : [],
  cart: {
    items: localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [],
    totalQuantity: localStorage.getItem("cartTotalQuantity")
      ? JSON.parse(localStorage.getItem("cartTotalQuantity"))
      : 0,
  },
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await axios.get("https://dummyjson.com/products");
    console.log(response.data, "inside the redux store");
    return response?.data.products;
  }
);

export const addToCart = createAsyncThunk(
  "products/addToCart",
  async (product) => {
    const existingCart = localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [];

    const existingItemIndex = existingCart.findIndex(
      (item) => item.id === product.id
    );

    if (existingItemIndex !== -1) {
      existingCart[existingItemIndex].quantity += product.quantity || 1;
    } else {
      existingCart.push({
        ...product,
        quantity: product.quantity || 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));

    const totalQuantity = existingCart.reduce(
      (total, item) => total + item.quantity,
      0
    );
    localStorage.setItem("cartTotalQuantity", JSON.stringify(totalQuantity));

    return { cart: existingCart, totalQuantity };
  }
);

export const removeFromCart = createAsyncThunk(
  "products/removeFromCart",
  async (productId) => {
    const existingCart = localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [];

    const updatedCart = existingCart.filter((item) => item.id !== productId);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    const totalQuantity = updatedCart.reduce(
      (total, item) => total + item.quantity,
      0
    );
    localStorage.setItem("cartTotalQuantity", JSON.stringify(totalQuantity));

    return { cart: updatedCart, totalQuantity };
  }
);

export const updateCartQuantity = createAsyncThunk(
  "products/updateCartQuantity",
  async ({ productId, quantity }) => {
    const existingCart = localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [];

    const updatedCart = existingCart.map((item) =>
      item.id === productId
        ? { ...item, quantity: Math.max(1, quantity) }
        : item
    );

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    const totalQuantity = updatedCart.reduce(
      (total, item) => total + item.quantity,
      0
    );
    localStorage.setItem("cartTotalQuantity", JSON.stringify(totalQuantity));

    return { cart: updatedCart, totalQuantity };
  }
);

export const clearCart = createAsyncThunk("products/clearCart", async () => {
  localStorage.removeItem("cart");
  localStorage.removeItem("cartTotalQuantity");
  return { cart: [], totalQuantity: 0 };
});

const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.products = action.payload;
      localStorage.setItem("products", JSON.stringify(action.payload));
    });
    builder.addCase(addToCart.fulfilled, (state, action) => {
      state.cart.items = action.payload.cart;
      state.cart.totalQuantity = action.payload.totalQuantity;
    });
    builder.addCase(removeFromCart.fulfilled, (state, action) => {
      state.cart.items = action.payload.cart;
      state.cart.totalQuantity = action.payload.totalQuantity;
    });
    builder.addCase(updateCartQuantity.fulfilled, (state, action) => {
      state.cart.items = action.payload.cart;
      state.cart.totalQuantity = action.payload.totalQuantity;
    });
    builder.addCase(clearCart.fulfilled, (state, action) => {
      state.cart.items = action.payload.cart;
      state.cart.totalQuantity = action.payload.totalQuantity;
    });
  },
});

export default productSlice.reducer;
