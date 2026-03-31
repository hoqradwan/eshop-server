/* eslint-disable no-undef */
import httpStatus from "http-status";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { Request, Response } from "express";
import { createProductToDB, getAllProductsFromDB } from "./product.service";

export const createProduct = catchAsync(async (req: Request, res: Response) => {
  const formattedProductData = JSON.parse(req.body.data);
     const image =
        req.files &&
            typeof req.files === "object" &&
            "image" in req.files &&
            Array.isArray((req.files as { [fieldname: string]: Express.Multer.File[] })["image"])
            ? ((req.files as { [fieldname: string]: (Express.Multer.File & { location?: string })[] })["image"][0].location ?? null)
            : null;
  const result = await createProductToDB(formattedProductData, image);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Product created successfully",
    data: result,
  });
});
export const getAllProducts = catchAsync(async (req: Request, res: Response) => {
  const result = await getAllProductsFromDB();

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Products retrieved successfully",
    data: result,
  });
});