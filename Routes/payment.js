import express from "express";
import {
  allOrders,
  chechout,
  userOrder,
  verify,
} from "../Controllers/payment.js";

import { Authenticated } from "../Middlewares/auth.js";

const router = express.Router();

// checkout
router.post("/checkout", chechout);

// verify payment & save to db
router.post("/verify-payment", verify);

// user order
router.get("/userorder", Authenticated, userOrder);

// all order
router.get("/orders", allOrders);

export default router;
