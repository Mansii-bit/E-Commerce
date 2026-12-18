import express from "express";
import { protect } from "../middleware/authMiddlewares.js";
import { admin } from "../middleware/adminMiddleware.js";
// import {createOrder,getOrders,myOrders,updateOrderStatus} from "../controllers/orderController.js";
import { createOrder,getOrders,myOrders,updateOrderStatus } from "../controllers/orderController.js";


const orderRouter = express.Router();

orderRouter.route("/").post(protect, createOrder).get(protect, admin, getOrders);
orderRouter.route("/myorders").get(protect, myOrders);
orderRouter.route("/:id/status").put(protect, admin, updateOrderStatus);

export default orderRouter;
