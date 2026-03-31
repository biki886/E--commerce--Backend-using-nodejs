import express from "express";
import {
  addToCart,
  clearCart,
  decreaseProductQty,
  removeProductFromCart,
  userCart,
} from "../Controllers/cart.controller.js";
import { isAuthinticated } from "../Middlewares/Auth.js";
const router = express.Router();

//add to cart
// @api -/api/cart/add
router.post("/add", isAuthinticated, addToCart);

//get user cart
router.get("/user", isAuthinticated, userCart);

//remove product from cart
router.delete("/remove/:productId", isAuthinticated, removeProductFromCart);

//clear cart
router.delete("/clear", isAuthinticated, clearCart);

//decrease qty
router.post("/--qty", isAuthinticated, decreaseProductQty);

export default router;
