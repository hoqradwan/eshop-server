import express from "express";
import { createCategory, getAllCategories } from "./category.controller";
const router = express.Router();
router.post("/", createCategory);
router.get("/", getAllCategories);
// router.get("/:id", getSingleCategory);
// router.delete("/:id", deleteCategory);

export const categoryRoutes = router;