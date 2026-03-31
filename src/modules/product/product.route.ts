import express from "express";
import { createProduct, getAllProducts } from "./product.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { productValidationSchema } from "./product.validation";
import { auth } from "../../middlewares/auth";
import upload from "../../middlewares/fileUploadNormal";
const router = express.Router();

router.post("/",  auth("admin"),  upload.fields([{ name: "image", maxCount: 5 }]), createProduct);
router.get("/", auth("admin"), getAllProducts);

export const productRoutes = router;
// validateRequest(productValidationSchema),