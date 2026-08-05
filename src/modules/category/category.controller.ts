import httpStatus from "http-status";
import sendResponse from "../../utils/sendResponse";
import { CustomRequest } from "../../utils/customRequest";
import catchAsync from "../../utils/catchAsync";
import { createCategoryInToDB, getAllCategoriesFromDB } from "./category.service";
import { Request, Response } from "express";

export const createCategory = catchAsync(async (req: CustomRequest, res: Response )=> {
  const result = await createCategoryInToDB(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Category created successfully",
    data: result,
  });
});
export const getAllCategories = catchAsync(async (req: CustomRequest, res: Response )=> {
  const result = await getAllCategoriesFromDB();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Categories retrieved successfully",
    data: result,
  });
});