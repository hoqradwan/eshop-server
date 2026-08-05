import { Category } from "./category.model";

export const createCategoryInToDB = async (categoryData: any) => {
  const category = await Category.create(categoryData);
  return category;
};
export const getAllCategoriesFromDB = async () => {
  const categories = await Category.find();
  return categories;
};