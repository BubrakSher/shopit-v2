import express from "express";
import { getProducts } from "../controllers/productControllers.js";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

const router = express.Router();

router.route("/products").get(getProducts);

export default router;
